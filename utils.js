//Tính điểm giới thiệu khách hàng bằng đệ quy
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
//Tính doanh thu theo từng loại phòng
function calculateRevenueByType () {
    const revenue = {
        Standard: 0,
        VIP: 0,
        Deluxe: 0
    };
    bookingSystem.bookingHistory.forEach(booking => {
        const room = 
            mockRooms 
                .flat() //Chuyển đổi từ mảng 2 chiều thành mảng 1 chiều
                .find(r => r.id === booking.roomId);
        if(room) {
            revenue[room.type] += booking.price;
        }
    });
    return revenue;
}
//Lọc các hóa đơn có giá trị > 2tr
function getHighValueBookings() {
    return bookingSystem.bookingHistory.filter(
        booking => booking.price > 2000000
    );
}
//Tính tổng doanh thu
function calculateTotalRevenue() {
    return bookingSystem.bookingHistory.reduce(
        (total, booking) => total + booking.price, 0);}
//Lấy danh sách tên khách hàng
function getCustomerNames() {
    return bookingSystem.bookingHistory.map(
        booking => booking.customerName
    );
}
//Duyệt từng tầng để tìm , lấy ra các nhóm phòng liền kề có số lượng đúng bằng yêu cầu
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
//Lưu dữ liệu của hệ thống vào LocalStorage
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
//Khôi phục dữ liệu để tránh f5 không mất đi dữ liệu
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