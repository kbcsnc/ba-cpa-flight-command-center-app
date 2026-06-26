api.controller = function($scope) {
  var c = this;
  c.lightboxImg = null;

  c.openLightbox = function(imgSrc) {
    c.lightboxImg = imgSrc;
  };

  c.closeLightbox = function() {
    c.lightboxImg = null;
  };
};
