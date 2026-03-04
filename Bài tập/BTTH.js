let products=[
    {
        id:1,
        name:"Bánh chưng thanh khúc",
        giò :150.000
    },
    {
        id:2,
        name:"Giờ lụa ước lễ",
        giò :180.000
    },
    {
        id:3,
        name:"Cành Đào Nhật tân",
        giò :500.000
    },
    {
        id:4,
        name:"Mức tết thập cẩm",
        giò :120.000
    },
    {
        id:5,
        name:"Lì xì may mắn",
        giò :20.000
    },
    {
        id:6,
        name:"Dưa hấu khắc chữ",
        giò :60.000
    },
];
let cart=[
    {
        id:1,
        name:"Bánh chưng thanh khúc",
        giò :150.000,
        quanlity:1,
    },
    {
        id:2,
        name:"Giờ lụa ước lễ",
        giò :180.000,
        quanlity:2,
    },
]
// tạo hàm hiện thị danh sách sản phẩm
function renderProducts(){
    let html="";
    for(let i=0;i<products.length;i++){
        html=html+` <div class="product-card">
                    <img src="/img/banhchung.webp" alt="">
                    <h3>${products[i].name}</h3>
                    <p class="price">${products[i].price}</p>
                    <button class="btn-add" id="btn-add-${products.id}">Thêm vào giỏ</button>
                </div>`
    }
    document.getElementById("product-list").innerHTML=html;
}
renderProducts();

function renderProducts(){
    let str="";
    for(let i=0;i<cart.length;i++){
        str=str+`<li>
                        <span class="cart-item-name">${products[i].name}</span>
                        <div>
                            <span class="cart-item-price">${products[i].price}</span>
                            <button class="btn-remove">X</button>
                        </div>
                    </li>`
    }
     document.getElementById("cart-list").innerHTML=str;
}
renderProducts();

//Hàm thêm sản phẩm vào giỏ hàng
function addtoCart(index){
    console.log("Thêm sản phẩm vào giở hàng",index);
    //sản phảm thêm vào giở hàng
    cart.push(products[index]);
    //gọi lại hàm render giở hàng 
    renderProducts();
}
