/* =========================================================
   DATA AWAL SISWA
   ========================================================= */

let daftarSiswa =
[
    {
        id: 1,
        nama: "Muhamad Sopiana Argiansah",
        nilai:
        {
            matematika: 100,
            ipa: 100,
            bInggris: 100
        }
    },

    {
        id: 2,
        nama: "Fitri Handayani",
        nilai:
        {
            matematika: 95,
            ipa: 90,
            bInggris: 93
        }
    },

    {
        id: 3,
        nama: "Ani Wijayanti",
        nilai:
        {
            matematika: 92,
            ipa: 88,
            bInggris: 95
        }
    },

    {
        id: 4,
        nama: "Irfan Hakim",
        nilai:
        {
            matematika: 91,
            ipa: 89,
            bInggris: 87
        }
    },

    {
        id: 5,
        nama: "Dodi Prasetyo",
        nilai:
        {
            matematika: 88,
            ipa: 85,
            bInggris: 80
        }
    }
];


/* =========================================================
   FUNCTION HITUNG RATA-RATA NILAI
   ========================================================= */

function hitungRataRata(nilai)
{
    const semuaNilai = Object.values(nilai);

    const total = semuaNilai.reduce(
        (sum, n) => sum + n,
        0
    );

    return total / semuaNilai.length;
}



/* =========================================================
   FUNCTION MEMBUAT BADGE RANKING
   ========================================================= */

function buatBadgeRanking(rank)
{
    if(rank === 1)
    {
        return `
        <div class="flex items-center gap-2 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full w-fit">
            👑 #1
        </div>`;
    }

    if(rank === 2)
    {
        return `
        <div class="flex items-center gap-2 bg-slate-200 text-slate-700 px-3 py-1 rounded-full w-fit">
            🥈 #2
        </div>`;
    }

    if(rank === 3)
    {
        return `
        <div class="flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1 rounded-full w-fit">
            ⭐ #3
        </div>`;
    }

    return `
    <div class="flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full w-fit">
        #${rank}
    </div>`;
}



/* =========================================================
   FUNCTION UPDATE STATISTIK DASHBOARD
   ========================================================= */

function updateStatistik()
{
    const total = daftarSiswa.length;

    document.getElementById("totalSiswa").textContent = total;

    if(total === 0)
    {
        document.getElementById("rataKelas").textContent = "-";
        document.getElementById("nilaiTertinggi").textContent = "-";
        document.getElementById("nilaiTerendah").textContent = "-";
        return;
    }

    const rataList =
        daftarSiswa.map(s => hitungRataRata(s.nilai));

    const rataKelas =
        rataList.reduce((a,b)=>a+b,0) / rataList.length;

    document.getElementById("rataKelas").textContent =
        rataKelas.toFixed(2);

    document.getElementById("nilaiTertinggi").textContent =
        Math.max(...rataList).toFixed(2);

    document.getElementById("nilaiTerendah").textContent =
        Math.min(...rataList).toFixed(2);
}



/* =========================================================
   FUNCTION RENDER TABEL SISWA
   ========================================================= */

function renderTabel()
{
    const tbody =
        document.getElementById("tabelSiswa");

    tbody.innerHTML = "";


    /* Tambahkan nilai rata-rata */

    const data =
        daftarSiswa.map(siswa =>
        ({
            ...siswa,
            rata: hitungRataRata(siswa.nilai)
        }));


    /* Sorting berdasarkan rata-rata */

    data.sort(
        (a,b) => b.rata - a.rata
    );


    /* Render setiap baris */

    data.forEach((siswa,index)=>
    {
        const rank = index + 1;

        const badge =
            buatBadgeRanking(rank);


        const row =
        `
        <tr class="hover:bg-slate-50">

            <td class="px-5 py-4">
                ${badge}
            </td>

            <td class="px-5 py-4 font-semibold text-slate-700">
                ${siswa.nama}
            </td>

            <td class="px-5 py-4">
                ${siswa.nilai.matematika}
            </td>

            <td class="px-5 py-4">
                ${siswa.nilai.ipa}
            </td>

            <td class="px-5 py-4">
                ${siswa.nilai.bInggris}
            </td>

            <td class="px-5 py-4 font-semibold text-slate-800">
                ${siswa.rata.toFixed(2)}
            </td>

            <td class="px-5 py-4">

                <div class="flex items-center gap-2">

                <!-- BUTTON EDIT -->

                <button
                    onclick="bukaEdit(${siswa.id})"
                    class="bg-blue-100 hover:bg-blue-200 text-blue-600
                    p-2 rounded-lg transition transform
                    hover:-translate-y-0.5 hover:shadow"
                >
                ✏️
                </button>


                    <!-- BUTTON DELETE -->

                    <button
                        onclick="hapusSiswa(${siswa.id})"
                        class="bg-red-100 hover:bg-red-200 text-red-600
                        p-2 rounded-lg transition transform
                        hover:-translate-y-0.5 hover:shadow"
                    >
                        🗑
                    </button>

                </div>

            </td>

        </tr>
        `;

        tbody.innerHTML += row;
    });

}



/* =========================================================
   FUNCTION TAMBAH SISWA
   ========================================================= */

document
.getElementById("formSiswa")
.addEventListener(
    "submit",
    function(e)
    {
        e.preventDefault();

        const nama =
            document.getElementById("nama")
            .value.trim();

        const mtk =
            document.getElementById("mtk").value;

        const ipa =
            document.getElementById("ipa").value;

        const ing =
            document.getElementById("inggris").value;


        /* VALIDASI */

        if(nama === "")
        {
            alert("Nama wajib diisi");
            return;
        }

        const regex =
            /^[A-Za-z\s]+$/;

        if(!regex.test(nama))
        {
            alert("Nama hanya boleh huruf");
            return;
        }


        const nilai =
            [mtk,ipa,ing];

        for(let n of nilai)
        {
            const angka = Number(n);

            if(!Number.isInteger(angka) || angka < 0 || angka > 100)
            {
                alert("Nilai harus angka 0-100");
                return;
            }
        }


        /* TAMBAH DATA */

        const siswaBaru =
        {
            id: Date.now(),

            nama: nama,

            nilai:
            {
                matematika: Number(mtk),
                ipa: Number(ipa),
                bInggris: Number(ing)
            }
        };


        daftarSiswa.push(siswaBaru);


        renderTabel();
        updateStatistik();

        this.reset();
    }
);



/* =========================================================
   FUNCTION DELETE SISWA
   ========================================================= */

function hapusSiswa(id)
{
    daftarSiswa =
        daftarSiswa.filter(
            siswa => siswa.id !== id
        );

    renderTabel();
    updateStatistik();
}


/* =========================================================
   BUTTON REFRESH
   ========================================================= */

document
.getElementById("btnRefresh")
.addEventListener(
    "click",
    function()
    {
        renderTabel();
        updateStatistik();
    }
);



/* =========================================================
   INITIAL RENDER
   ========================================================= */

renderTabel();
updateStatistik();



/* =========================================================
   STATE EDIT
   ========================================================= */

let siswaSedangEdit = null;
let dataAwalEdit = null;


/* =========================================================
   BUKA MODAL EDIT
   ========================================================= */

function bukaEdit(id)
{
    siswaSedangEdit =
        daftarSiswa.find(s => s.id === id);

    dataAwalEdit =
        JSON.stringify(siswaSedangEdit.nilai);

    document.getElementById("editNama").value =
        siswaSedangEdit.nama;

    document.getElementById("editMtk").value =
        siswaSedangEdit.nilai.matematika;

    document.getElementById("editIpa").value =
        siswaSedangEdit.nilai.ipa;

    document.getElementById("editInggris").value =
        siswaSedangEdit.nilai.bInggris;

    document
        .getElementById("modalEdit")
        .classList.remove("hidden");

    cekPerubahanEdit();
}


/* =========================================================
   TUTUP MODAL
   ========================================================= */

function tutupModalEdit()
{
    document
        .getElementById("modalEdit")
        .classList.add("hidden");

    siswaSedangEdit = null;
}


/* =========================================================
   CEK PERUBAHAN DATA
   ========================================================= */

function cekPerubahanEdit()
{
    const nilaiBaru =
    {
        matematika: Number(editMtk.value),
        ipa: Number(editIpa.value),
        bInggris: Number(editInggris.value)
    };

    const sama =
        JSON.stringify(nilaiBaru) === dataAwalEdit;

    const tombol =
        document.getElementById("btnUpdateEdit");

    if(sama)
    {
        tombol.disabled = true;
        tombol.className =
        "bg-slate-300 text-white px-4 py-2 rounded-lg cursor-not-allowed";
    }
    else
    {
        tombol.disabled = false;
        tombol.className =
        "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg";
    }
}


/* =========================================================
   UPDATE DATA SISWA
   ========================================================= */

document
.getElementById("btnUpdateEdit")
.addEventListener("click", function()
{
    siswaSedangEdit.nilai.matematika =
        Number(editMtk.value);

    siswaSedangEdit.nilai.ipa =
        Number(editIpa.value);

    siswaSedangEdit.nilai.bInggris =
        Number(editInggris.value);

    renderTabel();
    updateStatistik();

    tutupModalEdit();
});


/* =========================================================
   BUTTON BATAL
   ========================================================= */

document
.getElementById("btnBatalEdit")
.onclick = tutupModalEdit;

document
.getElementById("btnCloseModal")
.onclick = tutupModalEdit;


/* =========================================================
   VALIDASI INPUT EDIT
   ========================================================= */

["editMtk","editIpa","editInggris"].forEach(id =>
{
    document.getElementById(id)
    .addEventListener("input", e =>
    {
        let value = Number(e.target.value);

        if(value < 0) value = 0;
        if(value > 100) value = 100;

        e.target.value = value;

        cekPerubahanEdit();
    });
});

/* =========================================
   SIDEBAR TOGGLE (RESPONSIVE)
========================================= */

const sidebar =
    document.getElementById("sidebar");

const overlay =
    document.getElementById("overlay");

const toggleBtn =
    document.getElementById("toggleSidebar");


toggleBtn.addEventListener("click", () =>
{
    sidebar.classList.toggle("-translate-x-full");

    overlay.classList.toggle("hidden");
});


overlay.addEventListener("click", () =>
{
    sidebar.classList.add("-translate-x-full");

    overlay.classList.add("hidden");
});
