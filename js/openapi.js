



const artistNames = ["Laura Wheeler", "Malvin Gray Johnson"];

const artistHtmlIds = ["laura", "malvin"];

// API Key - would have preferred to use DEMO Key, but didn't want to hit request limits, which occurred when testing with DEMO Key
const apiKey = "PGCqQcWjjjtmMbjb996QjJn6PrtBmLRFBRmbpjfr";
//const apiKey = "DEMO_KEY";

// Finds the Index of the Gallery
let exploreGalleries = document.querySelectorAll(".exploreGalleries");
 
 for (let i = 0; i < exploreGalleries.length; i++){

  

  exploreGalleries[i].addEventListener("click", function(){
        getArtists(i);

  });

}



function getArtists(artistIndex){
const search = `"${artistNames[artistIndex]}"`;
  fetch(
    `https://api.si.edu/openaccess/api/v1.0/search?api_key=${apiKey}&q=${encodeURIComponent(search)}&rows=50`,
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error retrieving artwork");
      }
      return response.json();
    })

    .then((apiData) => {
      console.log("Success:", apiData);


      // Select the Appropriate Gallery with Artist HTML Id tag
      const gallerySection = document.getElementById(artistHtmlIds[artistIndex]);
      const galleryList = gallerySection.querySelector("ul");

      //Clears Out gallerList so that multiple rows aren't created
      galleryList.innerText= "";

      // Loop through Each Individual Artwork
      for (let i = 0; i < apiData.response.rows.length; i++) {
        const artworkData = apiData.response.rows[i];

        // Skip Records Without Images
        if (!artworkData.content.descriptiveNonRepeating.online_media) {
          continue;
        }

        // Skip Artwork by Earle Richardson
        if (
          artworkData.content.freetext.name[0].content.includes(
            "Earle Richardson",
          )
        ) {
          continue;
        }

         // Create Artwork List Item
        let artworkItem = document.createElement("li");
        galleryList.appendChild(artworkItem);
        

        // Create Artwork Image
        let artworkImage = document.createElement("img");
        artworkImage.src = artworkData.content.descriptiveNonRepeating.online_media.media[0].content;
        artworkImage.alt = artworkData.title;
        artworkItem.appendChild(artworkImage);

        // Create Artwork Title
        let artworkTitle = document.createElement("h4");
        artworkTitle.innerText = artworkData.title;
        artworkItem.appendChild(artworkTitle);

        // Create Artist Name
        let artistName = document.createElement("p");
        artistName.innerText = artworkData.content.freetext.name[0].content;
        artworkItem.appendChild(artistName);

        

        // Assign the Artwork's API ID for Viewing of Details
        let artworkApiId = artworkData.id;

        // Create View Details Button
        let viewDetailsButton = document.createElement("button");
        viewDetailsButton.innerText = "View Details";
        artworkItem.appendChild(viewDetailsButton);

        viewDetailsButton.addEventListener("click", function () {
          getArtworkDetails(artworkApiId);
        });
        
      
      }
      
        
    });


}



// Modal to Display Additonal Details on Artwork
let artworkModal = document.getElementById("artworkDialog");

// Second API Endpoint: Retrieve Individual Artwork Details
function getArtworkDetails(artworkApiId) {
  fetch(
    `https://api.si.edu/openaccess/api/v1.0/content/${artworkApiId}?api_key=${apiKey}`,
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error retrieving artwork details");
      }
      return response.json();
    })

    .then((artworkDetails) => {
      console.log("Artwork Details:", artworkDetails);

      // Assign Title of Art in Modal
      let artTitleModal = document.getElementById("modalArtworkTitle");
      artTitleModal.innerText = `Title: ${artworkDetails.response.title}`;

      // Assign Artist in Modal
      let modalArtist = document.getElementById("modalArtist");
      modalArtist.innerText = `Artist: ${artworkDetails.response.content.freetext.name[0].content}`;

      // Assign Source of Art in Modal
      let modalArtworkSource = document.getElementById("modalArtworkSource");
      modalArtworkSource.innerText = `Source: ${artworkDetails.response.content.descriptiveNonRepeating.data_source}`;

      artworkModal.showModal();
    });

  // Close View Details Modal
  let closeButton = document.getElementById("closeButton");
  closeButton.addEventListener("click", function () {
    artworkModal.close();
  });
}
