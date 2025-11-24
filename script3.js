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
    // div.addEventListener("mouseenter", () => {
    //     div.style.border = "2px solid #1f1f1f";
    //     div.style.backgroundColor = "#1f1f1f";
    // });

    // div.addEventListener("mouseleave", () => {
    //     div.style.border = "2px solid transparent";
    //     div.style.backgroundColor = "transparent";
    // });
    document.querySelector(".box_2_container_3").appendChild(div)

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


first_card("https://i.scdn.co/image/ab67616d00001e026404721c1943d5069f0805f3", "Aashiqui 2", "Mithoon , Ankit Tiwari, Jeet Gannguli")
first_card("https://i.scdn.co/image/ab67616d00001e02707ea5b8023ac77d31756ed4", "Yeh Jawaani Hai Deewani", "Pritam")
first_card("https://i.scdn.co/image/ab67616d00001e02711c1639b4bc0f9978ae77a6", "Sanam Teri Kasam (Original Motion Picture Soundtrack)", "Himeeh Reshammiya")
first_card("https://i.scdn.co/image/ab67616d00001e0283141000ee8ce3b893a0b425", "Finding Her", "Kushagra , Bharath , Saaheal ")
first_card("https://i.scdn.co/image/ab67616d00001e02a5183fa4b99bcec1f506418d", "Young G.O.A.T", "Cheema Y, Gur Sidhu")
first_card("https://i.scdn.co/image/ab67616d00001e021aa5adad8593923dcdf1a7d0", "Ultimate Love Songs - Arijit Singh", "Arijit Singh ")


