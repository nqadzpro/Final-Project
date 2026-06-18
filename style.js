let highlightedRooms = [];
//Xử lý logic đăng nhập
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
        updateAdminView();
        updateLoginUI();
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";
        alert("Đăng nhập thành công");
    } else {
        alert("Thông tin tài khoản hoặc mật khẩu không chính xác");
    }
}
//Xử lý logic đăng xuất
function logout() {
    const isLogin = localStorage.getItem("isLogin");
    if (!isLogin) {
        alert("Bạn chưa đăng nhập");
        return;
    }
    localStorage.removeItem("isLogin");
    updateAdminView();
    updateLoginUI();
    alert("Đã đăng xuất");
}
//Hiển thị giao diện Admin khi đã đăng nhập và ẩn khi đăng xuất
function updateAdminView() {
    const isLogin = localStorage.getItem("isLogin");
    const adminContent =
        document.getElementById("admin-content");
    if (isLogin) {
        adminContent.classList.remove("hidden");
    } else {
        adminContent.classList.add("hidden");
    }
}
//Hiển thị giao diện form đăng nhập khi đang ở trạng thái đăng xuất và ẩn form đăng nhập khi đã đăng nhập
function updateLoginUI() {
    const isLogin = localStorage.getItem("isLogin");
    const loginArea = document.getElementById("login-area");
    const logoutBtn = document.getElementById("logout-btn");
    if (isLogin) {
        loginArea.classList.add("hidden");
        logoutBtn.classList.remove("hidden");
    } else {
        loginArea.classList.remove("hidden");
        logoutBtn.classList.add("hidden");
    }
}
let selectedRoom = null;
const form = document.getElementById("booking-form");
const message = document.getElementById("message");
//Xử lý nghiệp vụ đặt phòng và giảm giá 5% hóa đơn cho người có điểm >= 20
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
renderHotelMap();
const customerBtn = document.getElementById("customer-view-btn");
const adminBtn = document.getElementById("admin-view-btn");
const customerView = document.getElementById("customer-view");
const adminView = document.getElementById("admin-view");
//Xử lý nghiệp vụ khi người dùng bấm nút Admin để chuyển đổi giao diện
adminBtn.addEventListener("click", function(e) {
    e.preventDefault();
    customerView.classList.add("hidden");
    adminView.classList.remove("hidden");
});
//Xử lý nghiệp vụ khi người dùng bấm nút khách hàng để chuyển đổi giao diện
customerBtn.addEventListener("click", function(e) {
    e.preventDefault();
    console.log("Customer clicked");
    adminView.classList.add("hidden");
    customerView.classList.remove("hidden");
});
const suggestBtn = document.getElementById("suggest-btn");
const suggestMessage = document.getElementById("suggest-message");
//Gợi ý tìm phòng liền kề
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
//Sắp xếp hóa đơn theo số tiền giảm dần
const sortBtn = document.getElementById("sort-price-btn");
sortBtn.addEventListener("click", function(){
    bookingSystem.bookingHistory.sort((a,b) => b.price - a.price);
    renderBookingHistory();
});
loadData();
updateAdminView();
updateLoginUI();
renderBookingHistory();
renderStatistics();
renderChart();
renderCustomers();
renderHotelMap();
