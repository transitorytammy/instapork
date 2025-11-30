var animateDelay = 1000;
var pigQuery = {
  "#aboutHam": "ham",
  "#aboutLoin": "pig loin",
  "#aboutButt": "pig butt",
  "#aboutJowl": "jowl",
  "#aboutShoulder": "pig shoulder",
  "#aboutBelly": "pig belly",
  "#aboutRibs": "pig ribs"
}

$(window).load(function() {
  setTimeout(function () {$('body').scrollTop(1) },0);
  initializeHoverEffects();
});

// look back at sam's solution for divided times to see how to use data-
$('#ham').click(function () {aboutParts('#aboutHam')});
$('#loin').click(function () {aboutParts('#aboutLoin')});
$('#butt').click(function () {aboutParts('#aboutButt')});
$('#jowl').click(function () {aboutParts('#aboutJowl')});
$('#shoulder').click(function () {aboutParts('#aboutShoulder')});
$('#belly').click(function () {aboutParts('#aboutBelly')});
$('#ribs').click(function () {aboutParts('#aboutRibs')});
$('.button').click(backToPig);


function aboutParts(pigPart) {
  $(pigPart).siblings().removeClass('active').hide();
  $(pigPart).show().addClass('active');
  $('#aboutPig').css("height", $(window).height());
  getSearchMatches(pigPart);
  $('body, html').animate({scrollTop:$('footer').offset().top}, animateDelay);
}

function backToPig() {
  $('body, html').animate({scrollTop:$('#pig').offset().top}, animateDelay, hideParts);

}
  function hideParts() {
    $('#aboutHam').hide().siblings().removeClass('active').hide();
    $('#aboutPig').css("height", "0px");
}

  function getSearchMatches(pigPart) {
    var yummlyAPI = "http://api.yummly.com/v1/api/recipes?_app_id=87296141&_app_key=6ce4d092bd66b4777eec2f0c4a30fcc1&q=";

    var apiCall = yummlyAPI + pigQuery[pigPart]; 
    $.ajax({                                                                   
      type: 'GET',
       url: apiCall,
       dataType: 'jsonp',
       success: displayRecipes,
       error: error               
    });
  }

  function displayRecipes(data) {
    matches = data['matches'];
    var recipes = [];
    for (var x=0; matches[x]; x++) {
      match = matches[x]['id'];
      recipes.push("<li><a href='http://www.yummly.com/recipe/" + match + "' target='_blank'>" + matches[x]['recipeName'] + "</a></li>");
    }
    $(".recipes").html(recipes);
  }

  function error(data, data2) {
    console.log("Error! " + data);
  }

// Initialize hover effects for pig parts
function initializeHoverEffects() {
  // Create tooltip element
  var $tooltip = $('<div class="pig-tooltip"></div>');
  $('body').append($tooltip);

  // Create highlight overlay
  var $highlight = $('<div class="pig-highlight"></div>');
  $('.pig-container').append($highlight);

  // Add hover events to all pig parts
  $('.parts').on('mouseenter', function(e) {
    var partName = $(this).attr('alt');
    var coords = $(this).attr('coords').split(',');
    var shape = $(this).attr('shape');

    // Calculate center position for tooltip
    var centerX, centerY;
    if (shape === 'rect') {
      centerX = (parseInt(coords[0]) + parseInt(coords[2])) / 2;
      centerY = parseInt(coords[1]) - 10; // Position above the area
    } else if (shape === 'poly') {
      // Calculate centroid of polygon
      var xCoords = [], yCoords = [];
      for (var i = 0; i < coords.length; i += 2) {
        xCoords.push(parseInt(coords[i]));
        yCoords.push(parseInt(coords[i + 1]));
      }
      centerX = xCoords.reduce((a, b) => a + b) / xCoords.length;
      centerY = Math.min(...yCoords) - 10; // Position above the area
    }

    // Get image dimensions and scale
    var $img = $('#pig');
    var imgNaturalWidth = $img[0].naturalWidth;
    var imgCurrentWidth = $img.width();
    var scale = imgCurrentWidth / imgNaturalWidth;

    // Scale coordinates
    var scaledX = centerX * scale;
    var scaledY = centerY * scale;

    // Position and show tooltip
    var imgOffset = $img.offset();
    $tooltip.text(partName.charAt(0).toUpperCase() + partName.slice(1));
    $tooltip.css({
      left: (imgOffset.left + scaledX) + 'px',
      top: (imgOffset.top + scaledY) + 'px',
      transform: 'translateX(-50%)'
    });
    $tooltip.addClass('show');

    // Create highlight overlay based on shape
    if (shape === 'rect') {
      var x1 = parseInt(coords[0]) * scale;
      var y1 = parseInt(coords[1]) * scale;
      var x2 = parseInt(coords[2]) * scale;
      var y2 = parseInt(coords[3]) * scale;

      $highlight.css({
        left: x1 + 'px',
        top: y1 + 'px',
        width: (x2 - x1) + 'px',
        height: (y2 - y1) + 'px',
        borderRadius: '8px'
      });
      $highlight.addClass('show');
    } else if (shape === 'poly') {
      // For polygons, create an approximate bounding box highlight
      var xCoords = [], yCoords = [];
      for (var i = 0; i < coords.length; i += 2) {
        xCoords.push(parseInt(coords[i]) * scale);
        yCoords.push(parseInt(coords[i + 1]) * scale);
      }
      var minX = Math.min(...xCoords);
      var maxX = Math.max(...xCoords);
      var minY = Math.min(...yCoords);
      var maxY = Math.max(...yCoords);

      $highlight.css({
        left: minX + 'px',
        top: minY + 'px',
        width: (maxX - minX) + 'px',
        height: (maxY - minY) + 'px',
        borderRadius: '12px'
      });
      $highlight.addClass('show');
    }
  });

  $('.parts').on('mouseleave', function() {
    $tooltip.removeClass('show');
    $highlight.removeClass('show');
  });

  // Update positions on window resize
  $(window).on('resize', function() {
    $tooltip.removeClass('show');
    $highlight.removeClass('show');
  });
}

