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
    get addBookingHistory() {
        return this.#bookingHistory;
    }
}

