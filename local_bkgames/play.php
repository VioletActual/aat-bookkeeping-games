<?php
// Renders one game full-screen. URL: /local/bkgames/play.php?game=doubleentry (or taccount)
require_once(__DIR__ . '/../../config.php');

require_login();
$context = context_system::instance();

// Whitelist the game name so nobody can inject anything odd through the URL.
$game = optional_param('game', 'doubleentry', PARAM_ALPHA);
if (!in_array($game, ['doubleentry', 'taccount'], true)) {
    $game = 'doubleentry';
}

$PAGE->set_context($context);
$PAGE->set_url(new moodle_url('/local/bkgames/play.php', ['game' => $game]));
$PAGE->set_pagelayout('standard');
$PAGE->set_title(get_string($game, 'local_bkgames'));
$PAGE->set_heading(get_string($game, 'local_bkgames'));

// Load our stylesheet, then the right JavaScript for the chosen game.
// These are plain static files under the plugin, served directly by the web server.
$PAGE->requires->css(new moodle_url('/local/bkgames/styles/game.css'));
if ($game === 'taccount') {
    $PAGE->requires->js(new moodle_url('/local/bkgames/js/taccount.js'), true);
} else {
    // Question bank loads first so the game can read it.
    $PAGE->requires->js(new moodle_url('/local/bkgames/js/questions_doubleentry.js'), true);
    $PAGE->requires->js(new moodle_url('/local/bkgames/js/doubleentry.js'), true);
}

echo $OUTPUT->header();

// The game draws itself inside this empty container.
echo html_writer::div('', '', ['id' => 'bkgames-root', 'data-game' => $game]);

$hub = new moodle_url('/local/bkgames/index.php');
echo html_writer::link($hub, get_string('backtohub', 'local_bkgames'), ['class' => 'bkgames-back']);

echo $OUTPUT->footer();
