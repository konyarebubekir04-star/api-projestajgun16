

function apiGet(url) {
    return fetch(url).then(res => res.json());
}

function apiPost(url, data) {
    return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json());
}

function apiPut(url, data) {
    return fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json());
}

function apiDelete(url) {
    return fetch(url, { method: 'DELETE' }).then(res => res.json());
}


function urunleriGetir() {
    return apiGet('api/products.php');
}


function dashboardGetir() {
    return apiGet('api/dashboard.php');
}


function kategorileriGetir() {
    return apiGet('api/categories.php');
}


function urunEkleApi(data) {
    return apiPost('api/add_product.php', data);
}


function urunGuncelleApi(data) {
    return apiPut('api/update_product.php', data);
}


function urunSilApi(id) {
    return apiDelete('api/delete_product.php?id=' + id);
}


function stokGuncelleApi(id, action) {
    return apiPost('api/update_stock.php', { UrunID: id, action: action });
}


function kategoriEkleApi(data) {
    return apiPost('api/add_category.php', data);
}