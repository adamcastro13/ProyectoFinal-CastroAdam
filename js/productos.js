const productos = [
    {
        id: 1,
        titulo: "Coca Cola 500ml",
        ean: "7790895000011",
        imagen: "img/coca500.jpg",
        stock: 20,
        stockMinimo: 5
    },
    {
        id: 2,
        titulo: "Coca Cola 1.5L",
        ean: "7790895000028",
        imagen: "img/coca15.jpg",
        stock: 15,
        stockMinimo: 5
    },
    {
        id: 3, 
        titulo: "Sprite 500ml",
        ean: "7790895000035",
        imagen: "img/sprite500.jpg",
        stock: 18,
        stockMinimo: 5
    },
    {
        id: 4,
        titulo: "Fanta Naranja 500ml",
        ean: "7790895000042",
        imagen: "img/fanta500.jpg", 
        stock: 12, 
        stockMinimo: 4
    },
    {
        id: 5,
        titulo: "Agua Mineral 500ml", 
        ean: "7790895000059", 
        imagen: "img/agua500.jpg", 
        stock: 30, 
        stockMinimo: 10
    },
    {
        id: 6,
        titulo: "Agua con Gas 500ml", 
        ean: "7790895000066", 
        imagen: "img/aguagas500.jpg", 
        stock: 22, 
        stockMinimo: 8
    },
    {
        id: 7,
        titulo: "Red Bull 250ml", 
        ean: "7790895000073", 
        imagen: "img/redbull.jpg", 
        stock: 10, 
        stockMinimo: 4
    },
    {
        id: 8,
        titulo: "Monster Energy 473ml", 
        ean: "7790895000080", 
        imagen: "img/monster.jpg", 
        stock: 14, 
        stockMinimo: 5
    },
    {
        id: 9,
        titulo: "Gatorade Naranja 500ml", 
        ean: "7790895000097", 
        imagen: "img/gatorade.jpg", 
        stock: 16, 
        stockMinimo: 6
    },
    {
        id: 10,
        titulo: "Pepsi 500ml", 
        ean: "7790895000103", 
        imagen: "img/pepsi500.jpg", 
        stock: 19, 
        stockMinimo: 5
    },

    {
        id: 11,
        titulo: "Papas Lays Clasicas", 
        ean: "7790895000110", 
        imagen: "img/lays.jpg", 
        stock: 25, 
        stockMinimo: 8
    },
    {
        id: 12,
        titulo: "Doritos Nacho", 
        ean: "7790895000127", 
        imagen: "img/doritos.jpg", 
        stock: 17, 
        stockMinimo: 6
    },
    {
        id: 13,
        titulo: "Cheetos", 
        ean: "7790895000134", 
        imagen: "img/cheetos.jpg", 
        stock: 13, 
        stockMinimo: 5
    },
    {
        id: 14,
        titulo: "Palitos Salados", 
        ean: "7790895000141", 
        imagen: "img/palitos.jpg", 
        stock: 21, 
        stockMinimo: 7
    },
    {
        id: 15,
        titulo: "Mani Salado", 
        ean: "7790895000158", 
        imagen: "img/mani.jpg", 
        stock: 28, 
        stockMinimo: 10
    },
    {
        id: 16,
        titulo: "Chocolate Milka",
        ean: "7790895000165",
        imagen: "img/milka.jpg",
        stock: 9,
        stockMinimo: 3
    },
    {
        id: 17,
        titulo: "Kinder Bueno", 
        ean: "7790895000172", 
        imagen: "img/kinder.jpg", 
        stock: 11, 
        stockMinimo: 4
    },
    {
        id: 18,
        titulo: "Bon o Bon", 
        ean: "7790895000189", 
        imagen: "img/bonobon.jpg", 
        stock: 24, 
        stockMinimo: 8
    },
    {
        id: 19,
        titulo: "Galletitas Oreo", 
        ean: "7790895000196", 
        imagen: "img/oreo.jpg", 
        stock: 20, 
        stockMinimo: 6
    },
    {
        id: 20,
        titulo: "Galletitas Pepitos", 
        ean: "7790895000202", 
        imagen: "img/pepitos.jpg", 
        stock: 18, 
        stockMinimo: 6
    },


    {
        id: 21,
        titulo: "Pan Lactal Blanco", 
        ean: "7790895000219", 
        imagen: "img/panblanco.jpg", 
        stock: 14, 
        stockMinimo: 5
    },
    {
        id: 22,
        titulo: "Pan Lactal Integral", 
        ean: "7790895000226", 
        imagen: "img/panintegral.jpg", 
        stock: 12, 
        stockMinimo: 4
    },
    {
        id: 23,
        titulo: "Leche Entera 1L", 
        ean: "7790895000233", 
        imagen: "img/leche.jpg", 
        stock: 26, 
        stockMinimo: 10
    },
    {
        id: 24,
        titulo: "Leche Descremada 1L", 
        ean: "7790895000240", 
        imagen: "img/lechedesc.jpg", 
        stock: 16, 
        stockMinimo: 6
    },
    {
        id: 25,
        titulo: "Yogur Bebible Frutilla", 
        ean: "7790895000257", 
        imagen: "img/yogur.jpg", 
        stock: 19, 
        stockMinimo: 7
    },


    {
        id: 26,
        titulo: "Hamburguesas Congeladas x4", 
        ean: "7790895000264", 
        imagen: "img/hamburguesas.jpg", 
        stock: 8, 
        stockMinimo: 3
    },
    {
        id: 27,
        titulo: "Papas Fritas Congeladas", 
        ean: "7790895000271", 
        imagen: "img/papasfritas.jpg", 
        stock: 10, 
        stockMinimo: 4
    },
    {
        id: 28,
        titulo: "Helado Pote Chocolate", 
        ean: "7790895000288", 
        imagen: "img/heladochoco.jpg", 
        stock: 7, 
        stockMinimo: 3
    },
    {
        id: 29,
        titulo: "Helado Pote Vainilla", 
        ean: "7790895000295", 
        imagen: "img/heladovainilla.jpg", 
        stock: 9, 
        stockMinimo: 3
    },
    {
        id: 30,
        titulo: "Hielo Bolsa 2kg", 
        ean: "7790895000301", 
        imagen: "img/hielo.jpg", 
        stock: 35, 
        stockMinimo: 12
    }
];
