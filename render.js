//Hiển thị sơ đồ phòng khách sạn
function renderHotelMap() {
    const hotelMap = document.getElementById("hotel-map");
    hotelMap.innerHTML = "";
    mockRooms.forEach(floor => {
        floor.forEach(room => {
            const roomElement = document.createElement("div");
            roomElement.innerHTML = `
                <div class="room-id">${room.id}</div>
                <div class="room-type">${room.type}</div>
                <div class="room-price">
                    ${room.basePrice.toLocaleString()} VNĐ
                </div>
            `;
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
//Hiển thị lịch sử đặt phòng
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
//Hiển thị bảng thống kê dành cho phần Admin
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
//Vẽ biểu đồ doanh thu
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
//Hiển thị danh sách khách hàng và điểm thưởng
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
