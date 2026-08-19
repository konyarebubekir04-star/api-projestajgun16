
function dashboardGuncelle(data) {
    document.getElementById('toplamUrun').textContent = data.toplam_urun;
    document.getElementById('toplamStok').textContent = data.toplam_stok;
    document.getElementById('toplamMaliyet').textContent = data.toplam_maliyet.toFixed(2) + ' TL';
    document.getElementById('kritikStok').textContent = data.kritik_stok;
    document.getElementById('enPahali').textContent = data.en_pahali;
    document.getElementById('enUcuz').textContent = data.en_ucuz;
}


function kategorileriDoldur(categories) {
    var s1 = document.getElementById('productCategory');
    var s2 = document.getElementById('editCategory');
    var s3 = document.getElementById('categoryFilter');
    
    s1.innerHTML = '<option value="">Kategori Secin</option>';
    s2.innerHTML = '<option value="">Kategori Secin</option>';
    s3.innerHTML = '<option value="">Tum Kategoriler</option>';
    
    for (var i = 0; i < categories.length; i++) {
        var c = categories[i];
        s1.innerHTML += '<option value="' + c.KategoriID + '">' + c.KategoriADI + '</option>';
        s2.innerHTML += '<option value="' + c.KategoriID + '">' + c.KategoriADI + '</option>';
        s3.innerHTML += '<option value="' + c.KategoriID + '">' + c.KategoriADI + '</option>';
    }
}


function kategoriListesiniGuncelle(categories) {
    var el = document.getElementById('categoryList');
    el.innerHTML = '';
    for (var i = 0; i < categories.length; i++) {
        el.innerHTML += '<span class="category-item">' + categories[i].KategoriADI + '</span>';
    }
}


function urunListesiniGuncelle(urunler) {
    var tbody = document.getElementById('productList');
    tbody.innerHTML = '';
    
    if (urunler.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:30px;">Urun bulunamadi</td></tr>';
        return;
    }
    
    for (var i = 0; i < urunler.length; i++) {
        var p = urunler[i];
        var cat = p.KategoriADI || 'Kategorisiz';
        var kritik = (p.StokAdedi <= p.KritikStokSeviyesi);
        var satirSinif = kritik ? ' class="kritik"' : '';
        var stokSinif = kritik ? ' class="stok-kritik"' : '';
        
        tbody.innerHTML += '<tr' + satirSinif + '>' +
            '<td>' + p.UrunID + '</td>' +
            '<td>' + p.UrunADI + '</td>' +
            '<td><span class="category-tag">' + cat + '</span></td>' +
            '<td>' + p.Fiyat + ' TL</td>' +
            '<td' + stokSinif + '>' + p.StokAdedi + '</td>' +
            '<td>' + p.KritikStokSeviyesi + '</td>' +
            '<td><button class="btn-stock btn-stock-minus" onclick="window.app.stokGuncelle(' + p.UrunID + ',\'decrease\')">-</button><button class="btn-stock" onclick="window.app.stokGuncelle(' + p.UrunID + ',\'increase\')">+</button></td>' +
            '<td><button class="btn btn-edit" onclick="window.app.modalAc(' + p.UrunID + ')">Duzenle</button><button class="btn btn-delete" onclick="window.app.urunSil(' + p.UrunID + ')">Sil</button></td>' +
            '</tr>';
    }
}


function uyariBariniGuncelle(urunler) {
    var kritikUrunler = [];
    for (var i = 0; i < urunler.length; i++) {
        if (urunler[i].StokAdedi <= urunler[i].KritikStokSeviyesi) {
            kritikUrunler.push(urunler[i]);
        }
    }
    
    var uyariBar = document.getElementById('uyariBar');
    var uyariMesaj = document.getElementById('uyariMesaj');
    var uyariDetay = document.getElementById('uyariDetay');
    
    if (kritikUrunler.length > 0) {
        uyariBar.classList.add('goster');
        uyariMesaj.textContent = 'Kritik stok seviyesinde ' + kritikUrunler.length + ' urun var!';
        var detay = '';
        for (var i = 0; i < Math.min(kritikUrunler.length, 3); i++) {
            detay += kritikUrunler[i].UrunADI + ' (' + kritikUrunler[i].StokAdedi + '/' + kritikUrunler[i].KritikStokSeviyesi + '), ';
        }
        if (kritikUrunler.length > 3) {
            detay += 've ' + (kritikUrunler.length - 3) + ' urun daha...';
        }
        uyariDetay.textContent = detay;
    } else {
        uyariBar.classList.remove('goster');
    }
}


function sonucSayisiniGuncelle(sayi) {
    document.getElementById('sonucSayisi').textContent = 'Toplam: ' + sayi + ' urun';
}


function modalAc(urun) {
    document.getElementById('editId').value = urun.UrunID;
    document.getElementById('editName').value = urun.UrunADI;
    document.getElementById('editPrice').value = urun.Fiyat;
    document.getElementById('editStock').value = urun.StokAdedi;
    document.getElementById('editKritik').value = urun.KritikStokSeviyesi;
    document.getElementById('editCategory').value = urun.KategoriID || '';
    document.getElementById('editModal').style.display = 'block';
}


function modalKapat() {
    document.getElementById('editModal').style.display = 'none';
}