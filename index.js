// ================= SELECTING ELEMENTS =================
const sideMenu = document.querySelector("aside");
const menuBtn = document.querySelector("#menu-btn");
const closeBtn = document.querySelector("#close-btn");
const themeToggler = document.querySelector(".theme-toggler");

// ================= SIDEBAR CONTROLS =================
menuBtn.addEventListener('click', () => {
    sideMenu.classList.add('show-sidebar');
});

closeBtn.addEventListener('click', () => {
    sideMenu.classList.remove('show-sidebar');
});

// ================= THEME TOGGLE (LIGHT/DARK) =================
themeToggler.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme-variables');
    themeToggler.querySelector('span:nth-child(1)').classList.toggle('active');
    themeToggler.querySelector('span:nth-child(2)').classList.toggle('active');
});

// ================= POPULATE ORDERS TABLE =================
Orders.forEach(order => {
    const tr = document.createElement('tr');

    let statusClass = 'primary';
    if(order.shipping === 'Declined') {
        statusClass = 'danger';
    } else if(order.shipping === 'Pending') {
        statusClass = 'warning';
    }

    const trContent = `
        <td>${order.productName}</td>
        <td>${order.productNumber}</td>
        <td>${order.paymentStatus}</td>
        <td class="${statusClass}">${order.shipping}</td>
        <td class="primary">Details</td>
    `;

    tr.innerHTML = trContent;
    document.querySelector('table tbody').appendChild(tr);
});