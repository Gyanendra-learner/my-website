function first_card(img_src, singName) {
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
    // div.addEventListener("mouseenter", () => {
    //     div.style.border = "2px solid #1f1f1f";
    //     div.style.backgroundColor = "#1f1f1f";
    // });

    // div.addEventListener("mouseleave", () => {
    //     div.style.border = "2px solid transparent";
    //     div.style.backgroundColor = "transparent";
    // });
    document.querySelector(".box_2_container_5").appendChild(div)

    // create image 
    let singer_img = document.createElement("img")
    singer_img.src = img_src
    singer_img.alt = "singer image "
    singer_img.style.width = "100%"
    singer_img.style.height = "154px"
    singer_img.style.borderRadius = "5px"
    div.appendChild(singer_img);   // ✅ append to div directly

    // create song name 
    // let  song_Name =  document.createElement("p")
    // song_Name.innerHTML =songN
    // song_Name.style.fontSize = "15px"
    // song_Name.style.color = "white" 
    // song_Name.style.fontWeight = "900"

    // song_Name.style.margin = "5px"
    //  div.appendChild(song_Name);    // ✅ append to div directly


    // create singer name 
    let singer_Name = document.createElement("p")
    singer_Name.innerHTML = singName
    singer_Name.style.fontSize = "16px"
    singer_Name.style.padding = "5px"
    singer_Name.style.color = "rgb(122, 123, 124)";

    div.appendChild(singer_Name);  // ✅ append to div directly


}


first_card("https://charts-images.scdn.co/assets/locale_en/regional/weekly/region_global_default.jpg", "Your weekly update of the most played ... ")
first_card("https://charts-images.scdn.co/assets/locale_en/regional/weekly/region_in_default.jpg", "Your weekly update of the most played...  ")
first_card("https://charts-images.scdn.co/assets/locale_en/regional/daily/region_global_default.jpg", "Your daily update of the most played...  ")
first_card("https://charts-images.scdn.co/assets/locale_en/regional/daily/region_in_default.jpg", "Your daily update of the most played... ")
first_card("https://charts-images.scdn.co/assets/locale_en/viral/daily/region_global_default.jpg", "Your daily update of the most viral tracks... ")
first_card("https://charts-images.scdn.co/assets/locale_en/viral/daily/region_in_default.jpg", "Your daily update of the most viral tracks... ")


