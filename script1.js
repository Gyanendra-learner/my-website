function first_card(img_src, songN, singName) {
    // creating div container along with border image
    let div = document.createElement("div")
    div.setAttribute("class", "first_structure")
    div.style.width = "250px"
    div.style.height = "250px"
    div.style.border = "2px solid transparent"
    div.style.background = "transparent"
    div.style.borderWidth = "0px"
    div.style.borderRadius = "5px"
    div.style.overflow = "hidden"
    // div.style.transition = "border-color 0.3s ease, background-color 0.3s ease"
    // div.addEventListener("mouseenter", () => {
    //     div.style.border = "2px solid #1f1f1f";
    //     div.style.backgroundColor = "#1f1f1f";
    // });

    // div.addEventListener("mouseleave", () => {
    //     div.style.border = "2px solid transparent";
    //     div.style.backgroundColor = "transparent";
    // });
     document.querySelector(".box_2_container_1").appendChild(div)

    // create image 
    let singer_img = document.createElement("img")
    singer_img.src = img_src
    singer_img.alt = "singer image "
    singer_img.style.width = "100%"
    singer_img.style.height = "154px"
    singer_img.style.borderRadius = "5px"
    div.appendChild(singer_img);   // ✅ append to div directly

    // create song name 
    let song_Name = document.createElement("p")
    song_Name.innerHTML = songN
    song_Name.style.fontSize = "15px"
    song_Name.style.color = "white"
    song_Name.style.fontWeight = "900"

    song_Name.style.margin = "5px"
    div.appendChild(song_Name);    // ✅ append to div directly


    // create singer name 
    let singer_Name = document.createElement("p")
    singer_Name.innerHTML = singName
    singer_Name.style.fontSize = "13px"
    singer_Name.style.padding = "5px"
    singer_Name.style.color = "rgb(122, 123, 124)";

    div.appendChild(singer_Name);  // ✅ append to div directly


}


first_card("https://i.scdn.co/image/ab67616d00001e0246d3481941322a56eaa18973", "Khayaal", "Tailwinnder , NDS")
first_card("https://i.scdn.co/image/ab67616d00001e0232205123b55089a0b3083a32", "Chikiri Chikiri (From 'Peddi') [TELUGU]", "A.R. Rahman , Mohit Chauhan")
first_card("https://i.scdn.co/image/ab67616d00001e0251abba486e842616a7e862d5", "Midnight Call", "Harkirat Sangha,Starboy X")
first_card("https://i.scdn.co/image/ab67616d00001e02bd4019754e80605515b605c2", "GlobeTrotter (From 'GlobeTrotter')", "M. M. Keeravaani , Shruti Haasan, Kala Bhairava")
first_card("https://i.scdn.co/image/ab67616d00001e026e005f238ab77c3a483b8c4b", "Gal Sun", "Sabat Batin, Rackstar")
first_card("https://i.scdn.co/image/ab67616d00001e027b4e782448d9281ad9f50d96", "3 Shaukk (From 'De De Pyaar De 2')", "Avvy Sra,Karan Aujla,Jyotica Tangri ")


