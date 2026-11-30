let titel = document.getElementById('titel');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let create = document.getElementById('create');
let deleteAll = document.getElementById('deleteAll');
let mode = 'create';
let tmp;
let stitel = document.getElementById('Stitel');
let scategory = document.getElementById('Scategory');
let search = document.getElementById('search');
let totall = document.getElementsByClassName('totall');
// get total //

function getTotal() {
    if (price.value > 0) {
        let result;
        result = (+price.value + +taxes.value + +ads.value) - discount.value;
        total.innerHTML = `${result} DA`;
    }
    else {
        total.innerHTML = '';
    }
}
// create item //
// save data in local storage //
let newpro = [];
if (localStorage.data != null) {
    newpro = JSON.parse(localStorage.data);
}
else {
    newpro = [];
}

create.onclick = function () {
    // clean code //
    if (titel.value.trim() === '' || price.value.trim() === '') {
        window.alert('الرجاء إدخال بيانات المنتج');
    }
    else {
        let addData = {
            titel: titel.value,
            price: price.value,
            taxes: taxes.value,
            ads: ads.value,
            discount: discount.value,
            total: total.innerHTML,
            count: count.value,
            category: category.value,
        }
        if (mode === 'create') {
            if (addData.count > 100) {
                window.alert('لا يمكنك إدخال أكثر من 100 منتج');
                return;
            }
            if (addData.count > 1) {
                for (let i = 0; i < addData.count; i++) {
                    newpro.push(addData);
                }
            }
            else {
                newpro.push(addData);
            }
        }
        else {
            newpro[tmp] = addData;
            mode = 'create';
            create.innerHTML = 'Create';
            count.style.display = 'block';
            total.style.background = 'red';
        }
        localStorage.setItem('data', JSON.stringify(newpro));
        clearData();
        showdata();
    }
}
// clear data input //
function clearData() {
    titel.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

// read data //

let tbody = document.getElementById('tbody');
function showdata() {
    let table = '';
    for (let i = 0; i < newpro.length; i++) {
        table += `
        <tr>
        <td>${i}</td>
        <td>${newpro[i].titel}</td>
        <td>${newpro[i].price}</td>
        <td>${newpro[i].taxes}</td>
        <td>${newpro[i].ads}</td>
        <td>${newpro[i].discount}</td>
        <td>${newpro[i].total}</td>
        <td>${newpro[i].category}</td>
        <td><i id="update" onclick="updateproduct(${i})" class="fa-solid fa-pen-to-square"></i></td>
        <td><i id="delete" onclick="deleteproduct(${i})" class="fa-solid fa-trash-can"></i></td>
    </tr>
        `
    }
    tbody.innerHTML = table;
    // delete all //
    if (newpro.length > 0) {
        deleteAll.classList.remove('hide');
        deleteAll.innerHTML = `DELETE ALL (${newpro.length})`
    }
    else {
        deleteAll.classList.add('hide');
    }
}
showdata();

// delete product //

function deleteproduct(i) {
    newpro.splice(i, 1);
    localStorage.data = JSON.stringify(newpro);
    showdata();
}

// event delete all //

function supr() {
    localStorage.clear();
    newpro.splice(0);
    showdata();
}

// update product //

function updateproduct(i) {
    titel.value = newpro[i].titel;
    price.value = newpro[i].price;
    taxes.value = newpro[i].taxes;
    ads.value = newpro[i].ads;
    discount.value = newpro[i].discount;
    total.innerHTML = newpro[i].total;
    category.value = newpro[i].category;
    getTotal();
    mode = 'update';
    create.innerHTML = 'Update';
    count.style.display = 'none';
    window.scroll(
        {
            top: 0,
            behavior: "smooth"
        }
    )
    tmp = i;
}

// search //

let modeSearch = 'titel';
function searchpro(id) {
    if (id == 'Stitel') {
        modeSearch = 'titel';
        search.placeholder = 'Search By Titel';
    }
    else {
        modeSearch = 'category';
        search.placeholder = 'Search By Category';
    }
    search.focus();
}
// search data //
function searchData(value)
{
    let table = '';
    if(modeSearch == 'titel')
    {
        for(let i = 0; i < newpro.length; i ++)
        {
            if(newpro[i].titel.includes(value))
            {
                table += `
                <tr>
                   <td>${i}</td>
                   <td>${newpro[i].titel}</td>
                   <td>${newpro[i].price}</td>
                   <td>${newpro[i].taxes}</td>
                   <td>${newpro[i].ads}</td>
                   <td>${newpro[i].discount}</td>
                   <td>${newpro[i].total}</td>
                   <td>${newpro[i].category}</td>
                   <td><i id="update" onclick="updateproduct(${i})" class="fa-solid fa-pen-to-square"></i></td>
                   <td><i id="delete" onclick="deleteproduct(${i})" class="fa-solid fa-trash-can"></i></td>
                </tr>
                        `
            }
        }
    }
    else{
            for(let i = 0; i < newpro.length; i ++)
        {
            if(newpro[i].category.includes(value))
            {
                table += `
                <tr>
                   <td>${i}</td>
                   <td>${newpro[i].titel}</td>
                   <td>${newpro[i].price}</td>
                   <td>${newpro[i].taxes}</td>
                   <td>${newpro[i].ads}</td>
                   <td>${newpro[i].discount}</td>
                   <td>${newpro[i].total}</td>
                   <td>${newpro[i].category}</td>
                   <td><i id="update" onclick="updateproduct(${i})" class="fa-solid fa-pen-to-square"></i></td>
                   <td><i id="delete" onclick="deleteproduct(${i})" class="fa-solid fa-trash-can"></i></td>
                </tr>
                        `
            }
        }
    }
    tbody.innerHTML = table;
}