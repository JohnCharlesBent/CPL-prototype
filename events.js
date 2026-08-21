/*
 * Cranston Public Library - "What's Happening" events widget
 * -------------------------------------------------------------
 * Fetches the live upcoming-events feed from the library's Springshare
 * (libcal/libapps) API, strips the widget's own HTML wrapper, and renders
 * a clean list of event title / date-time / branch / link into the
 * #eventList container. Loaded as an external script, placed right
 * before the <footer> element so the DOM it targets already exists.
 */
(function () {
  'use strict';

  var API_URL = 'https://events.cranstonlibrary.org/api_events.php?m=upc&cid=15394&audience=4562-4566-4564-4563&c=&d=&l=4&context=object&format=js';
  
  var MONTHS = {
    january: '01', february: '02', march: '03', april: '04', may: '05', june: '06',
    july: '07', august: '08', september: '09', october: '10', november: '11', december: '12'
  };

  var DATETIME_RE = /(\d{1,2}):(\d{2})\s*(am|pm)\s+(\w+),\s+(\w+)\s+(\d{1,2}),\s+(\d{4})/i;

  function formatTime(hour, minute, ampm) {
    var h = parseInt(hour, 10);
    var ap = ampm.toUpperCase();
    return (minute === '00') ? (h + ap) : (h + ':' + minute + ap);
  }

  // Turns the raw "1:00pm Tuesday, August 4, 2026" style strings from the
  // widget into the "Tue, 08.04.26 | 1PM & 3PM" style used in this layout.
  function formatEventMeta(fromText, toText) {
    var fromMatch = fromText && fromText.match(DATETIME_RE);
    var toMatch = toText && toText.match(DATETIME_RE);

    if (!fromMatch) {
      return { dateLabel: (fromText || '').trim(), timeLabel: (toText || '').trim() };
    }

    var weekday = fromMatch[4];
    var month = fromMatch[5];
    var day = fromMatch[6];
    var year = fromMatch[7];

    var mm = MONTHS[month.toLowerCase()] || '01';
    var dd = day.length === 1 ? ('0' + day) : day;
    var yy = year.slice(-2);
    var weekdayAbbr = weekday.slice(0, 3);

    var dateLabel = weekdayAbbr + ', ' + mm + '.' + dd + '.' + yy;

    var fromTime = formatTime(fromMatch[1], fromMatch[2], fromMatch[3]);
    var timeLabel = fromTime;

    if (toMatch) {
      var toTime = formatTime(toMatch[1], toMatch[2], toMatch[3]);
      if (toTime !== fromTime) {
        timeLabel = fromTime + ' & ' + toTime;
      }
    }

    return { dateLabel: dateLabel, timeLabel: timeLabel };
  }

  function textOfRow(table, rowSelector) {
    var row = table.querySelector(rowSelector);
    if (!row) return '';
    var cells = row.querySelectorAll('td');
    var valueCell = cells[cells.length - 1];
    return valueCell ? valueCell.textContent.replace(/\s+/g, ' ').trim() : '';
  }

  // The libapps/Springshare widget response is a small JS program that
  // builds an HTML string, assigns it to a "SpringshareAPI" object, then
  // calls .render() to inject it into a div with a matching id. Rather
  // than regex-scrape the escaped HTML string ourselves, we let the
  // widget's own script run against a detached container and then read
  // the DOM it produced -- this survives minor formatting changes upstream.
  function extractEventsFromWidgetScript(scriptText) {
    
    var idMatch = scriptText.match(/new SpringshareAPI\(\s*['"]([^'"]+)['"]\s*\)/);
    if (!idMatch) {
      throw new Error('Could not locate widget container id in API response.');
    }
    var divId = idMatch[1];

    var container = document.createElement('div');
    container.id = divId;
    container.style.display = 'none';
    document.body.appendChild(container);

    var runWidget = new Function(scriptText);
    runWidget();

    var tables = container.querySelectorAll('table.s-lc-ea-tb');
    var events = [];

    tables.forEach(function (table) {
      var titleLink = table.querySelector('.s-lc-ea-ttit a');
      var title = titleLink ? titleLink.textContent.replace(/\s+/g, ' ').trim() : 'Untitled Event';
      var url = titleLink ? titleLink.href : '#';

      var fromText = textOfRow(table, '.s-lc-ea-from');
      var toText = textOfRow(table, '.s-lc-ea-to');
      var branch = textOfRow(table, '.tcam');

      var meta = formatEventMeta(fromText, toText);

      events.push({
        title: title,
        url: url,
        dateLabel: meta.dateLabel,
        timeLabel: meta.timeLabel,
        branch: branch
      });
    });

    container.parentNode.removeChild(container);
    return events;
  }


  function renderEvents(events) {

    var list = document.getElementById('eventList');
    var status = document.getElementById('statusLine');
    if (!list) return;
    list.innerHTML = '';

    if (!events.length) {
      if (status) status.textContent = 'No upcoming events found right now.';
      return;
    }

    if (status) status.style.display = 'none';

    events.forEach(function (evt) {
      var li = document.createElement('li');

      var a = document.createElement('a');
      a.className = 'event-card';
      a.href = evt.url;
      a.target = '_blank';
      a.rel = 'noopener';

      var title = document.createElement('p');
      title.className = 'event-title';
      title.textContent = evt.title;

      var meta = document.createElement('p');
      meta.className = 'event-meta';
      meta.textContent = evt.dateLabel + (evt.timeLabel ? (' | ' + evt.timeLabel) : '');

      var branch = document.createElement('p');
      branch.className = 'event-branch';
      branch.textContent = evt.branch;

      var arrow = document.createElement('span');
      arrow.className = 'event-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';

      a.appendChild(title);
      a.appendChild(meta);
      a.appendChild(branch);
      a.appendChild(arrow);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function showError(message) {
    var status = document.getElementById('statusLine');
    if (!status) return;
    status.textContent = message;
    status.classList.add('error');
  }

  function init() {
    fetch(API_URL)
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed with status ' + res.status);
        return res.text();
      })
      .then(function (scriptText) {
        var events = extractEventsFromWidgetScript(scriptText);
        renderEvents(events);
      })
      .catch(function (err) {
        console.error('Failed to load Cranston Library events:', err);
        showError('Unable to load live events right now (' + err.message + ').');
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();