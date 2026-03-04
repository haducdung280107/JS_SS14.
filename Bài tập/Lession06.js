const products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];
const productList =document.getElementById("product-list");

for(let i=0; i<products.length;i++){
    let product=products[i];
    productList.innerHTML+=`
    <div class="product"> 
    <h3></h3>${product.name}</h3>
    <p>Giá tiền :${product.price}VND</p>
    </div>`;
}
const productForm =document.getElementById("product-form");

productForm.addEventListener('submit',function(e){
    e.preventDefault();

const namevalue=document.getElementById("product-name").value;
const pricevalue=document.getElementById("product-price").value;

    if(namevalue!=="" && pricevalue!==""){
        const newproduct={
            id:products.length+1,
            name:namevalue,
            price:pricevalue
        };
        productList.innerHTML+=`
        <li class="product-item">
        <h3>${newproduct.name}</h3>
        <p>Giá tiền:${newproduct.price} VND</p>
        <button class="delete-btn">Xóa</button>
        </li>`;

        document.getElementById('product-name').value = "";
        document.getElementById('product-price').value = "";
    }else{
       alert("Vui lòng nhập đầy đủ tên và giá!");
    } 
});
productList.addEventListener('click', function(e) {
if(e.target.classList.contains('delete-btn')){
    const isConfirm = confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (isConfirm) {
            const li = e.target.parentElement;
            li.remove();
        }
    }

if(e.target.classList.contains("edit-price-btn")){
    const newPrice = prompt("Nhập giá mới (VND):");
    if(newPrice!==null && newPrice!==""){
        const priceElement = e.target.parentElement.querySelector('.price-display');
        priceElement.innerText = formatCurrency(newPrice);
        }
    }
});
const searchInput = document.getElementById('search-input');
searchInput.addEventListener('input', function() {
const searchValue = searchInput.value.toLowerCase();
const productItems = document.querySelectorAll('.product-item');
productItems.forEach(function(item) {
const productName = item.querySelector('h3').innerText.toLowerCase();
    if (productName.includes(searchValue)) {
        item.style.display = "";
    } else {
            item.style.display = "none"; 
        }
    });
});
const btnSortAsc = document.getElementById('sort-asc');
const btnSortDesc = document.getElementById('sort-desc');
btnSortAsc.addEventListener('click', function() {
    products.sort(function(a, b) {
        return a.price - b.price; 
    });
    render(); 
});
btnSortDesc.addEventListener('click', function() {
    products.sort(function(a, b) {
        return b.price - a.price;
    });
    render();
});
