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
    document.querySelector(".box_2_container_4").appendChild(div)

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


first_card("https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/4YRxDV8wJFPHPTeXepOstw/en-GB", "Aashiqui 2", "with Mithoon , Ankit Tiwari, Jeet Gannguli")
first_card("https://i.scdn.co/image/ab67616d00001e02707ea5b8023ac77d31756ed4", "Arijit Singh Radio", "Pritam")
first_card("https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/4fEkbug6kZzzJ8eYX6Kbbp/en", "KK Radio", "with Himeeh Reshammiya")
first_card("https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/0oOet2f43PA68X5RxKobEy/en", "Shreya Ghoshal Radio", "with A.R Rahman, Arijit Singh ")
first_card("https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/2FKWNmZWDBZR4dE5KX4plR/en-GB", "Diljit Dosanjh Radio", "with Shub ,Badshah")
first_card("https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/7uIbLdzzSEqnX0Pkrb56cR/en", "Yo Yo Honey Singh Radio", "with Pritam Hardy Sandhu ")


