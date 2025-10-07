class Peserta{
    constructor(nama, umur, nilai){
        this._nama = nama;
        this._umur = umur;
        this.nilai = nilai;
    }

    pesertaSay(){
        console.log(`Nama : ${this._nama}`);
        console.log(`Umur : ${this._umur}`);
    }

     // getter
    get nilai(){
        return this._nilai;
    }

    // setter
    set nilai(x){
        if (x > 100 || x < 0){
            this._nilai = 0;
            console.log("Nilai tidak valid jadi di anggap tidak lulus");
        } else {
            this._nilai = x;
        }
    }

    cekNilai(){
        if(this.nilai >= 90 && this.nilai <=100){
            console.log(`Nilai : ${this.nilai} (A)`)
        } 
        else if(this.nilai >= 80 && this.nilai <=89){
            console.log(`Nilai : ${this.nilai} (B)`)
        }
        else if(this.nilai >= 70 && this.nilai <=79){
            console.log(`Nilai : ${this.nilai} (C)`)
        }
        else if(this.nilai >= 60 && this.nilai <=69){
            console.log(`Nilai : ${this.nilai} (D)`)
        } else{
        console.log(`Nilai : ${this.nilai} (Tidak Lulus)`)
        }
    }
}

// child jurusan web
class ProgramWeb extends Peserta{
    constructor(nama, umur, nilai, web){
        super(nama, umur, nilai);
        this.web = web;
    }

    webSay(){
        console.log(`Jurusan ${this.web}`)
    }
}

// child jurusan desain
class ProgramDesain extends Peserta{
    constructor(nama, umur, nilai, desain){
        super(nama, umur, nilai);
        this.desain = desain;
    }

    desainSay(){
        console.log(`Jurusan : ${this.desain}`)
    }
}

// instantiate peserta 1
let peserta1 =  new Peserta('Budi', 18);
peserta1.pesertaSay();
const nilai1 = new Peserta();
nilai1.nilai = 76; 
nilai1.cekNilai();
let web1 =  new ProgramWeb('Budi', 18, 76, 'Pengembangan web dengan nodejs dan react');
web1.webSay();

// instantiate peserta 2
let peserta2 =  new Peserta('Nina', 20);
peserta2.pesertaSay();
const nilai2 = new Peserta();
nilai2.nilai = 88; 
nilai2.cekNilai();
let desain1 =  new ProgramDesain('Nina', 20, 88, 'Desain ui/ux');
desain1.desainSay();
