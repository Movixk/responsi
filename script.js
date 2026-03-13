async function loadData(){
    const res = await fetch("/mahasiswa");
    const data = await res.json();

    const tabel = document.getElementById("tabel");
    tabel.innerHTML="";

    data.forEach(m=>{
        tabel.innerHTML += `
        <tr>
        <td class="border p-2">${m.id}</td>
        <td class="border p-2">${m.nama}</td>
        <td class="border p-2">${m.nim}</td>
        <td class="border p-2">
        <button onclick="hapus(${m.id})" class="bg-red-500 text-white px-2">Delete</button>
        </td>
        </tr>
        `;
    })
}

async function tambahData(){

    const nama = document.getElementById("nama").value;
    const nim = document.getElementById("nim").value;

    await fetch("/mahasiswa",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({nama,nim})
    })

    loadData();
}

async function hapus(id){

    await fetch("/mahasiswa/"+id,{
        method:"DELETE"
    })

    loadData();
}

loadData();async function loadData(){
    const res = await fetch("/mahasiswa");
    const data = await res.json();

    const tabel = document.getElementById("tabel");
    tabel.innerHTML="";

    data.forEach(m=>{
        tabel.innerHTML += `
        <tr>
        <td class="border p-2">${m.id}</td>
        <td class="border p-2">${m.nama}</td>
        <td class="border p-2">${m.nim}</td>
        <td class="border p-2">
        <button onclick="hapus(${m.id})" class="bg-red-500 text-white px-2">Delete</button>
        </td>
        </tr>
        `;
    })
}

async function tambahData(){

    const nama = document.getElementById("nama").value;
    const nim = document.getElementById("nim").value;

    await fetch("/mahasiswa",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({nama,nim})
    })

    loadData();
}

async function hapus(id){

    await fetch("/mahasiswa/"+id,{
        method:"DELETE"
    })

    loadData();
}

loadData();