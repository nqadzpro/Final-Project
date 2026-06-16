let highlightedRooms = [];
function login() {
    const admin = {
        username: "admin",
        password: "123"
    };
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if(username === "" || password === "") {
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
    }
    if(username === admin.username &&
        password === admin.password
    ) {
        localStorage.setItem("isLogin", true);
        alert("Đăng nhập thành công");
    } else {
        alert("Thông tin tài khoản hoặc mật khẩu không chính xác");
    }
}
function logout() {
    const isLogin = localStorage.getItem("isLogin");
    if (!isLogin) {
        alert("Bạn chưa đăng nhập");
        return;
    }
    localStorage.removeItem("isLogin");
    alert("Đã đăng xuất");
}
class Room{
    #isBooked = false;
    #basePrice
    constructor(id, type, floor, basePrice) {
        this.id = id;
        this.type = type;
        this.floor = floor;
        this.basePrice = basePrice
    }
    get basePrice() {
        return this.#basePrice;
    }
    set basePrice(value) {
        if (value<0) {
            throw new Error ("Giá tiền không được âm");
        }
        this.#basePrice = value;
    }
    book () {
        if (this.#isBooked) {
            throw new Error ("Phòng đã được đặt");
        }
        this.#isBooked = true;
        return true;
    }
    cancel () {
        this.#isBooked = false;
        return true;
    }
    get isBooked() {
        return this.#isBooked;
    }
}
class Customer{
    constructor(id, name, phone, referredBy = null) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.referredBy = referredBy;
    }
}
class BookingSystem {
    #rooms = [];
    #bookingHistory = [];
    constructor() {}
    addRoom(room) {
        this.#rooms.push(room);
    }
    get rooms() {
        return this.#rooms;
    }
    addBookingHistory(booking) {
        this.#bookingHistory.push(booking);
    }
    get bookingHistory() {
        return this.#bookingHistory;
    }
}
let mockRooms = [
    [
        new Room(101, "Standard", 1, 500000),
        new Room(102, "Standard", 1, 500000),
        new Room(103, "Standard", 1, 500000),
        new Room(104, "Standard", 1, 500000),
        new Room(105, "VIP", 1, 800000)
    ],

    [
        new Room(201, "Standard", 2, 600000),
        new Room(202, "Standard", 2, 600000),
        new Room(203, "Standard", 2, 600000),
        new Room(204, "Standard", 2, 1200000),
        new Room(205, "Deluxe", 2, 900000)
    ],

    [
        new Room(301, "Standard", 3, 700000),
        new Room(302, "Standard", 3, 700000),
        new Room(303, "VIP", 3, 1500000),
        new Room(304, "Deluxe", 3, 1000000),
        new Room(305, "VIP", 3, 1500000)
    ],
];  
const customers = [
    new Customer(1, "Nguyen Van A", "0900000001", null),
    new Customer(2, "Tran Van B", "0900000002", 1),
    new Customer(3, "Le Van C", "0900000003", 2),
    new Customer(4, "Pham Van D", "0900000004", 3)
];
const bookingSystem = new BookingSystem();
let selectedRoom = null;
function renderHotelMap() {
    const hotelMap = document.getElementById("hotel-map");
    hotelMap.innerHTML = "";
    mockRooms.forEach(floor => {
        floor.forEach(room => {
            const roomElement = document.createElement("div");
            roomElement.textContent = room.id;
            if (room.isBooked) {
                roomElement.className = "room bg-red";
            }
            else if (highlightedRooms.includes(room)) {
                roomElement.className = "room bg-highlight";
            } 
            else {
                roomElement.className = "room bg-green";
            }
            roomElement.addEventListener("click", () => {
                selectedRoom = room;
                document.querySelectorAll(".room")
                .forEach(room => {
                    room.classList.remove("selected");
                });
                roomElement.classList.add("selected");
            });
            hotelMap.appendChild(roomElement);
        });
    });
}
const form = document.getElementById("booking-form");
const message = document.getElementById("message");
    form.addEventListener("submit",function(e){
        e.preventDefault();
        message.textContent = "";
        let discountMessage = "";
        const customerName = document.getElementById("customer-name").value;
        const customerPhone = document.getElementById("customer-phone").value;
        const phoneRegex = /^[0-9]{10}$/;
        if (!customerName || !customerPhone) {
            message.textContent = "Vui lòng nhập đầy đủ thông tin";
            return; 
        }
        if (!selectedRoom) {
            message.textContent = "Vui lòng chọn phòng";
            return;
        }
        if (customerName.trim().length < 3) {
            message.textContent = "Tên khách hàng phải có ít nhất 3 ký tự";
            return;
        }
        if (!phoneRegex.test(customerPhone)) {
            message.textContent = "Số điện thoại không hợp lệ";
            return;
        }
        try {
            selectedRoom.book();
            let finalPrice = selectedRoom.basePrice;
            const customer = customers.find(
                c => c.phone === customerPhone
            );
            if (customer) {
                const points = calculateReferralPoints(
                    customer.id,
                    customers
                );
                if (points >= 20) {
                    finalPrice *= 0.95;
                    discountMessage = "Bạn được giảm giá 5%";
                }
            }
            const invoice = {roomId: selectedRoom.id, customerName, customerPhone, price: finalPrice};
            const invoiceClone = JSON.parse(JSON.stringify(invoice));
            bookingSystem.addBookingHistory(invoiceClone);
            saveData();
            renderBookingHistory();
            renderChart();
            message.textContent = discountMessage ? `${discountMessage}.Đặt phòng thành công` : "Đặt phòng thành công";
            form.reset();
            selectedRoom = null;
            renderHotelMap();
            renderStatistics();
        } catch(error) {
            message.textContent = error.message;
        }
});
function renderBookingHistory() {
    const historyBody = document.getElementById("history-body");
    historyBody.innerHTML = "";
    bookingSystem.bookingHistory.forEach(booking => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${booking.roomId}</td>
            <td>${booking.customerName}</td>
            <td>${booking.customerPhone}</td>
            <td>${booking.price}</td>`;
        historyBody.appendChild(row);
    });
}
renderHotelMap();
const customerBtn = document.getElementById("customer-view-btn");
const adminBtn = document.getElementById("admin-view-btn");
const customerView = document.getElementById("customer-view");
const adminView = document.getElementById("admin-view");
adminBtn.addEventListener("click", function(e) {
    e.preventDefault();
    customerView.classList.add("hidden");
    adminView.classList.remove("hidden");
});
customerBtn.addEventListener("click", function(e) {
    e.preventDefault();
    console.log("Customer clicked");
    adminView.classList.add("hidden");
    customerView.classList.remove("hidden");
});
function suggestAdjacentRooms(quantity) {
    for (const floor of mockRooms) {
        if (quantity > floor.length) {
            continue;
        }
        for (let i=0; i<=floor.length - quantity; i++) {
            const group = floor.slice(i, i + quantity);
            const available = group.every(room => !room.isBooked);
            if (available) {
                return group;
            }
        }
    }
    return null;
}
const suggestBtn = document.getElementById("suggest-btn");
const suggestMessage = document.getElementById("suggest-message");
suggestBtn.addEventListener("click", function() {
    const quantity = Number(document.getElementById("room-quantity").value);
    if(quantity<=0) {
        suggestMessage.textContent = "Vui lòng nhập số lượng hợp lệ";
        return;
    }
    const result = suggestAdjacentRooms(quantity);
    console.log(result);
    if (!result) {
        suggestMessage.textContent = "Không tìm thấy nhóm phòng phù hợp";
        return;
    }
    highlightedRooms = result;
    suggestMessage.textContent = `Đã tìm thấy ${quantity} phòng liền kề`;
    renderHotelMap();
});
function getHighValueBookings() {
    return bookingSystem.bookingHistory.filter(
        booking => booking.price > 2000000
    );
}
function calculateTotalRevenue() {
    return bookingSystem.bookingHistory.reduce(
        (total, booking) => total + booking.price, 0);}
function getCustomerNames() {
    return bookingSystem.bookingHistory.map(
        booking => booking.customerName
    );
}
function renderStatistics() {
    const totalRevenue = calculateTotalRevenue();
    const highValueBookings = getHighValueBookings();
    const customerNames = getCustomerNames();
    document.getElementById("total-revenue").textContent = `Tổng doanh thu: ${totalRevenue.toLocaleString()} VNĐ`;
    document.getElementById("high-value-count").textContent = `Hóa đơn trên 2 triệu: ${highValueBookings.length}`;
    const customerList = document.getElementById("customer-list");
    customerList.innerHTML = "";
    customerNames.forEach(name => {
        const li = document.createElement("li");
        li.textContent = name;
        customerList.appendChild(li);
    });
}
const sortBtn = document.getElementById("sort-price-btn");
sortBtn.addEventListener("click", function(){
    bookingSystem.bookingHistory.sort((a,b) => b.price - a.price);
    renderBookingHistory();
});
function calculateReferralPoints(customerId, allCustomers) {
    const customer = allCustomers.find (c => c.id === customerId);
    if (!customer || customer.referredBy === null) {
        return 0;
    }
    return (
        10+
        calculateReferralPoints(customer.referredBy, allCustomers)
    );
}
function renderCustomers() {
    const customerBody = document.getElementById("customer-body");
    customerBody.innerHTML = "";
    customers.forEach(customer => {
        const points = calculateReferralPoints(customer.id, customers);
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${points}</td>`;
        customerBody.appendChild(row);
    });
}
function calculateRevenueByType () {
    const revenue = {
        Standard: 0,
        VIP: 0,
        Deluxe: 0
    };
    bookingSystem.bookingHistory.forEach(booking => {
        const room = 
            mockRooms 
                .flat()
                .find(r => r.id === booking.roomId);
        if(room) {
            revenue[room.type] += booking.price;
        }
    });
    return revenue;
}
function renderChart() {
    const canvas = document.getElementById("revenue-chart");
    const ctx = canvas.getContext("2d");
    const revenue = calculateRevenueByType();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "blue";
    ctx.fillRect(50, 250, 80, -revenue.Standard / 5000);
    ctx.fillStyle = "red";
    ctx.fillRect(180, 250, 80, -revenue.VIP / 5000);
    ctx.fillStyle = "green";
    ctx.fillRect(310, 250, 80, -revenue.Deluxe / 5000);
}
function saveData() {
    localStorage.setItem(
        "bookingHistory",
        JSON.stringify(
            bookingSystem.bookingHistory
        )
    );
    localStorage.setItem(
        "rooms",
        JSON.stringify(mockRooms)
    );
}
function loadData() {
    const saveBookings = localStorage.getItem("bookingHistory");
    const savedRooms = localStorage.getItem("rooms"); 
    if(savedRooms) {
        const rawRooms = JSON.parse(savedRooms);
        const restoredRooms = 
            rawRooms.map(floor => 
                floor.map(roomData => 
                    new Room(
                        roomData.id,
                        roomData.type,
                        roomData.floor,
                        roomData.basePrice
                    )
                )
            );
        mockRooms = restoredRooms;
    }
    if (saveBookings) {
        const bookings = JSON.parse(saveBookings);
        bookings.forEach(booking => {
            const room = mockRooms
                .flat()
                .find(r => r.id === booking.roomId);
            if (room) {
                room.book();
            }
            bookingSystem.addBookingHistory(booking);
        });
    }
}
loadData();
renderBookingHistory();
renderStatistics();
renderChart();
renderCustomers();
renderHotelMap();
