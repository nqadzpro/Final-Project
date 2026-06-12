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
    constructor(id, type, floor, basePrice) {
        this.id = id;
        this.type = type;
        this.floor = floor;
        this.basePrice = basePrice
    }
    get isBooked() {
        return this.#isBooked;
    }
}
