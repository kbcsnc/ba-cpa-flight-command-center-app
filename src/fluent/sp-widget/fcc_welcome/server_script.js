(function() {
  data.userName = '';
  data.userDisplayName = '';
  data.greeting = '';
  data.currentDate = '';
  data.currentTime = '';

  try {
    data.userName = gs.getUserName();

    // Scoped-safe user display name lookup
    var userGr = new GlideRecord('sys_user');
    userGr.setLimit(1);
    if (userGr.get(gs.getUserID())) {
      data.userDisplayName = userGr.getDisplayValue('name') || gs.getUserName();
    } else {
      data.userDisplayName = gs.getUserName();
    }

    var now = new GlideDateTime();

    // Get hour for greeting
    var hour = parseInt(now.getLocalTime().getByFormat('HH'), 10);
    if (hour < 12) data.greeting = 'Good morning';
    else if (hour < 18) data.greeting = 'Good afternoon';
    else data.greeting = 'Good evening';

    // Format date using JavaScript Date from GlideDateTime epoch
    var dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    var monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    var epoch = parseInt(now.getNumericValue(), 10);
    var jsDate = new Date(epoch);
    data.currentDate = dayNames[jsDate.getUTCDay()] + ', ' + jsDate.getUTCDate() + ' ' + monthNames[jsDate.getUTCMonth()] + ' ' + jsDate.getUTCFullYear();

    // Time from GlideTime (this works fine for HH:mm)
    data.currentTime = now.getLocalTime().getByFormat('HH:mm');
  } catch (e) {
    gs.error('FCC Welcome widget error: ' + e.message);
    data.greeting = 'Welcome';
    data.userDisplayName = gs.getUserName();
    data.currentDate = '';
    data.currentTime = '';
  }
})();
