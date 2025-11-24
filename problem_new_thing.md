new thing leran:
1. grabing svg element from the inspect and using : xmlns="http://www.w3.org/2000/svg"

2. learn how to  create a scrollable  

3. filter:invert()

4.  width: 100%;       
 /* image fill container width */

5.  flex-wrap: wrap;  //important  helps in overflow

6. how to  provide  a horizontal scrollbal   when item full in flexbox.   


7. problem: How to change width and height of image when using it as a background-imge

sol: When you use an image as a CSS background-image, you don’t directly change its width and height like you would with an 
<img> tag. Instead, you control how it scales and fits inside the element using the background-size property.

Here are the main options:

🎨 CSS Options for background-size
background-position: center;
background-size: cover;   /* or contain, or exact values */

8. code to disallowing  the copy of elemnent through cursor:   css-property:
      user-select: none;       /* Standard */
     -webkit-user-select: none; /* Chrome/Safari */
     -moz-user-select: none;    /* Firefox */
      -ms-user-select: none;     /* IE/Edge */

9. changing the scrollbar : css-property:
   /* Target the whole scrollbar */
    ::-webkit-scrollbar {
    width: 12px;              /* width of vertical scrollbar */
    height: 12px;             /* height of horizontal scrollbar */
    }

    /* Track (background of scrollbar) */
    ::-webkit-scrollbar-track {
    background: #1e1e1e;       /* dark background */
    }

    /* Handle (the draggable part) */
    ::-webkit-scrollbar-thumb {
    background: #444;          /* dark gray handle */
    border-radius: 6px;        /* rounded corners */
    }

    /* Handle on hover */
    ::-webkit-scrollbar-thumb:hover {
    background: #666;          /* lighter gray when hovered */
    }

  10. how to add a favicon :
 
 ✅ Steps to Add a Website Logo in the Tab
Prepare your logo file

Save your logo as a small square image (commonly 16×16, 32×32, or 48×48 pixels).

Formats supported: .ico, .png, .jpg, .svg (PNG or ICO are most reliable).

Place the file in your project

Put it in your site’s root folder (e.g., /favicon.ico or /images/favicon.png).

Link it in your HTML <head>

html
<head>
  <title>My Website</title>
  <link rel="icon" type="image/png" href="favicon.png">
  <!-- or -->
  <link rel="shortcut icon" href="favicon.ico" type="image/x-icon">
</head>           

                
11. Got it 👍 — the issue is that visibility: hidden hides the entire element including its children, not just the border. That’s why your inner content disappears.

What you really want is:

The border should be invisible normally.

On hover, the border should appear, while the inner content stays visible.

You don’t need visibility: hidden for this. Instead, control the border style/color/width directly.

✅ Solution: Toggle Border on Hover
html
<div class="box">
  <p>Inner content stays visible</p>
</div>
css
.box {
  border: 2px solid transparent; /* invisible border initially */
  padding: 10px;
}

.box:hover {
  border-color: black; /* border appears on hover */
}

problems: 
1. i have given the display flex to my main nav but how can we  place each item in flex to different places .
