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
        alert("Đăng nhập thành công");
    } else {
        alert("Thông tin tài khoản hoặc mật khẩu không chính xác");
    }
function logout() {
    localStorage.removeItem("isLogin");
    alert("Đã đăng xuất");
}
}