function second_card(artist_imgUrl, artistN) {
  let circle_div = document.createElement("div")
  circle_div.style.width = "250px"
  circle_div.style.height = "250px"
  circle_div.style.border = "2px solid #1f1f1f"
  circle_div.style.borderWidth = "0px"
  circle_div.style.borderRadius = "5px"
  circle_div.style.overflow = "hidden"
  // circle_div.addEventListener("mouseenter", () => {
  //   div.style.border = "2px solid #1f1f1f";
  //   div.style.backgroundColor = "#1f1f1f";
  // });

  // circle_div.addEventListener("mouseleave", () => {
  //   div.style.border = "2px solid transparent";
  //   div.style.backgroundColor = "transparent";
  // });

  document.querySelector(".box_2_container_2").appendChild(circle_div)

  //1st element of my container circle_div ;image_box_creation 
  let img_Box = document.createElement("div")
  img_Box.style.width = "150px"
  img_Box.style.height = "150px"
  img_Box.style.border = "2px solid black"
  img_Box.style.borderRadius = "100px"
  img_Box.style.backgroundImage = `url(${artist_imgUrl})`
  img_Box.style.backgroundPosition = "center"
  img_Box.style.backgroundSize = "cover"
  // img_Box.style.borderWidth = "0px"
  circle_div.appendChild(img_Box)

  // creation of artist name 

  let artist_Name = document.createElement("p")
  artist_Name.innerHTML = artistN
  artist_Name.style.fontSize = "18px"
  artist_Name.style.color = "white"
  artist_Name.style.fontWeight = "lighter"

  artist_Name.style.margin = "9px"
  circle_div.appendChild(artist_Name);

  let accupation = document.createElement("p")
  accupation.innerHTML = "Artist"
  accupation.style.fontSize = "13px"
  accupation.style.padding = "2px"
  accupation.style.margin = "9px"
  accupation.style.color = "rgb(122, 123, 124)";

  circle_div.appendChild(accupation);

}






second_card("https://i.scdn.co/image/ab67616100005174cb6926f44f620555ba444fca", "Pritam")
second_card("https://i.scdn.co/image/ab67616100005174b19af0ea736c6228d6eb539c", "A.R. Rahman")
second_card("https://i.scdn.co/image/ab67616100005174bc7e4fffd515b47ff1ebbc1f", "Yo Yo Honey Singh")
second_card("https://i.scdn.co/image/ab676161000051745ba2d75eb08a2d672f9b69b7", "Arijit Singh")
second_card("https://i.scdn.co/image/ab676161000051744490e20daec093c04ede38c6", "Subh")


