       
function previewImage(event) {
    const profilePic = document.getElementById('profile-pic');
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            profilePic.src = e.target.result;
        }
        reader.readAsDataURL(file);
    }
}

window.onload = function() {
let initialData = {};

// Lấy dữ liệu đã lưu trong LocalStorage (nếu có)
const savedData = JSON.parse(localStorage.getItem('formData'));

// Cập nhật dữ liệu đã lưu khi tải lại trang
if (savedData) {
    document.querySelectorAll('.editable-input').forEach(input => {
        if (savedData[input.id]) {
            input.value = savedData[input.id];
        }
    });
    document.querySelectorAll('textarea').forEach(textarea => {
        if (savedData[textarea.id]) {
            textarea.value = savedData[textarea.id];
        }
    });
}

// Lưu thông tin mỗi khi người dùng thay đổi dữ liệu
    document.querySelectorAll('.editable-input').forEach(input => {
        input.addEventListener('input', function() {
            saveData();
        });
    });
    document.querySelectorAll('textarea').forEach(textarea => {
        textarea.addEventListener('input', function() {
            saveData();
        });
    });

    // Hàm lưu dữ liệu vào LocalStorage
    function saveData() {
        const formData = {};
        document.querySelectorAll('.editable-input').forEach(input => {
            formData[input.id] = input.value;
        });
        document.querySelectorAll('textarea').forEach(textarea => {
            formData[textarea.id] = textarea.value;
        });
        localStorage.setItem('formData', JSON.stringify(formData));
    }
};

// Xóa toàn bộ thông tin
document.getElementById('reset-button').addEventListener('click', function() {
    localStorage.removeItem('formData'); // Xóa dữ liệu trong LocalStorage
    window.location.reload(); // Tải lại trang để áp dụng trạng thái ban đầu
});

function toggleInputType(inputId, defaultValue) {
    const inputElement = document.getElementById(inputId);

    // Chuyển sang kiểu "month" khi click vào
    inputElement.addEventListener('focus', function () {
        this.type = 'month';
        this.value = ''; // Xóa giá trị text
    });

    // Chuyển về kiểu "text" khi mất focus
    inputElement.addEventListener('blur', function () {
        if (this.value === '') {
            this.type = 'text';
            this.value = defaultValue; // Trả lại giá trị mặc định
        }
    });
}
window.onload = function() {
    // Gọi hàm cho từng cặp input
    toggleInputType('startDate1', 'bắt đầu');
    toggleInputType('endDate1', 'kết thúc');
    toggleInputType('startDate2', 'bắt đầu');
    toggleInputType('endDate2', 'kết thúc');
    toggleInputType('startDate3', 'bắt đầu');
    toggleInputType('endDate3', 'kết thúc');
    toggleInputType('startDate4', 'bắt đầu');
    toggleInputType('endDate4', 'kết thúc');

    // Đặt lớp "dimmed" cho tất cả ô nhập liệu ban đầu
    document.querySelectorAll('.editable-input').forEach(input => {
        input.classList.add('dimmed');
        input.classList.add('not-changed'); // Đánh dấu ô chưa thay đổi
    });

    // Thêm sự kiện khi người dùng thay đổi dữ liệu
    document.querySelectorAll('.editable-input').forEach(input => {
        input.addEventListener('input', function() {
            // Thay đổi lớp khi có giá trị mới
            this.classList.remove('dimmed');
            this.classList.add('changed');
            saveData();
        });
    });

    document.querySelectorAll('.input-field').forEach(input => {
    // Xóa nội dung khi nhấp
    input.addEventListener('focus', function() { // Sử dụng 'focus' thay vì 'click'
        this.value = ''; 
        this.classList.add('active'); // Thêm class active khi nhấp vào ô nhập
    });

    // Khi ô nhập mất tiêu điểm
    input.addEventListener('blur', function() {
        if (this.value === '') {
            this.classList.remove('active'); // Bỏ class active nếu không có giá trị
            this.value = this.getAttribute('placeholder'); // Đặt lại placeholder nếu không có giá trị
        }
    });
});

function createBubble() {
    const bubbleCount = Math.floor(Math.random() * 5) + 3; 
    for (let i = 0; i < bubbleCount; i++) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    
    // Kích thước ngẫu nhiên cho bong bóng
    const size = Math.random() * 150 + 30;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;

    // Màu ngẫu nhiên (có thể giữ nguyên nếu bạn đã cập nhật)
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    bubble.style.background = `rgba(${r}, ${g}, ${b}, 0.5)`;

    // Vị trí ngẫu nhiên cả chiều ngang và chiều dọc
    bubble.style.left = `${Math.random() * 120 - 10}vw`; // Từ -10vw đến 110vw
    bubble.style.top = `${Math.random() * 120 - 10}vh`; // Từ -10vh đến 110vh
    // Thời gian hoạt ảnh ngẫu nhiên
    bubble.style.animationDuration = `${Math.random() * 10 + 5}s`; 

    // Thêm bong bóng vào .bouncing-balls
    document.querySelector('.bouncing-balls').appendChild(bubble);

    // Xóa bong bóng sau một thời gian
    setTimeout(() => {
        bubble.remove();
    }, 10000); // Bong bóng tồn tại trong 10 giây
}
}

// Tạo bong bóng mỗi 2 giây
setInterval(createBubble, 2000);
};