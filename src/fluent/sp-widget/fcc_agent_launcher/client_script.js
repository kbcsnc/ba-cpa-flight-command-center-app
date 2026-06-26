api.controller = function($window) {
  var c = this;

  c.openPlayground = function() {
    $window.open(c.data.playgroundUrl, '_blank');
  };

  c.useSamplePrompt = function(prompt) {
    var encodedPrompt = encodeURIComponent(prompt);
    $window.open(c.data.playgroundUrl + '?prompt=' + encodedPrompt, '_blank');
  };
};
