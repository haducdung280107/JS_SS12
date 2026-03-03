const readlineSync = require('readline-sync');

let students = [
    { id: "S01", name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active", deletedAt: null },
    { id: "S02", name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active", deletedAt: null }
];

// --- HÀM HỖ TRỢ (HELPER) ---
const findStudentById = (id) => students.find(s => s.id === id);

// 1. Thêm mới (Có kiểm tra trùng ID)
const createStudent = () => {
    console.log("\n--- THÊM SINH VIÊN MỚI ---");
    const id = readlineSync.question("ID: ");
    if (findStudentById(id)) return console.log("Lỗi: ID này đã tồn tại!");

    const name = readlineSync.question("Họ tên: ");
    const age = parseInt(readlineSync.question("Tuổi (16-60): "));
    const gpa = parseFloat(readlineSync.question("GPA (0-10): "));
    const status = readlineSync.question("Trạng thái (active/inactive): ");
    const newStudent = { id, name, age, gpa, status, deletedAt: null };
    
    // Validate nhanh
    if (!name || isNaN(age) || isNaN(gpa)) {
        console.log("Lỗi: Dữ liệu nhập vào không hợp lệ!");
    } else {
        students.push(newStudent);
        console.log("Thêm thành công!");
    }
};

// 2. Cập nhật (Sửa lỗi để trống giá trị)
const updateStudent = () => {
    const id = readlineSync.question("Nhập ID cần sửa: ");
    const s = findStudentById(id);
    if (!s) return console.log("Không tìm thấy!");

    const newName = readlineSync.question(`Tên mới (${s.name}): `);
    const newAge = readlineSync.question(`Tuổi mới (${s.age}): `);
    const newGpa = readlineSync.question(`GPA mới (${s.gpa}): `);

    if (newName) s.name = newName;
    if (newAge) s.age = parseInt(newAge);
    if (newGpa) s.gpa = parseFloat(newGpa);

    console.log("Cập nhật thành công!");
};

// 3. Xóa tạm thời (Soft Delete)
const softDeleteStudent = () => {
    const id = readlineSync.question("Nhập ID muốn xóa: ");
    const s = findStudentById(id);
    if (!s || s.deletedAt) return console.log("Không tìm thấy hoặc đã xóa rồi!");

    if (readlineSync.keyInYNStrict("Bạn có chắc chắn muốn xóa?")) {
        s.status = "inactive";
        s.deletedAt = new Date().toLocaleString(); // Lưu ngày xóa
        console.log("Đã chuyển vào thùng rác!");
    }
};

// 4. Xem danh sách (Lọc & Phân trang đơn giản)
const viewStudents = () => {
    // Chỉ xem những người chưa bị xóa
    let list = students.filter(s => s.deletedAt === null);

    console.log("\n--- DANH SÁCH SINH VIÊN ---");
    if (list.length === 0) {
        console.log("Trống!");
    } else {
        console.table(list);
    }
    readlineSync.question("Nhan Enter de quay lai menu...");
};

// 5. Thống kê (Analytics)
const analyticsDashboard = () => {
    if (students.length === 0) return console.log("Không có dữ liệu.");

    const total = students.length;
    const avgGpa = (students.reduce((sum, s) => sum + s.gpa, 0) / total).toFixed(2);
    
    console.log(`\n--- BÁO CÁO NHANH ---`);
    console.log(`> Tổng số: ${total} sinh viên`);
    console.log(`> GPA trung bình toàn trường: ${avgGpa}`);
    
    // Tìm thủ khoa
    const top = [...students].sort((a, b) => b.gpa - a.gpa)[0];
    console.log(`> Sinh viên xuất sắc nhất: ${top.name} (${top.gpa})`);
};

// --- VÒNG LẶP CHÍNH ---
const main = () => {
    while (true) {
        console.log("\n==== QUẢN LÝ SINH VIÊN (NODEJS) ====");
        const menu = [
            'Xem danh sách', 
            'Thêm mới', 
            'Cập nhật', 
            'Xóa tạm thời', 
            'Thống kê', 
            'Thoát'
        ];
        const choice = readlineSync.keyInSelect(menu, 'Chọn chức năng:', {cancel: false});

        if (choice === 0) viewStudents();
        else if (choice === 1) createStudent();
        else if (choice === 2) updateStudent();
        else if (choice === 3) softDeleteStudent();
        else if (choice === 4) analyticsDashboard();
        else if (choice === 5) process.exit();
    }
};

main();