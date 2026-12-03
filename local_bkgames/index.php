<?php
// Landing page: shows the two games as cards. URL: /local/bkgames/index.php
require_once(__DIR__ . '/../../config.php');

require_login();                                  // Only logged-in users can see it.
$context = context_system::instance();

$PAGE->set_context($context);
$PAGE->set_url(new moodle_url('/local/bkgames/index.php'));
$PAGE->set_pagelayout('standard');
$PAGE->set_title(get_string('hubtitle', 'local_bkgames'));
$PAGE->set_heading(get_string('hubtitle', 'local_bkgames'));
$PAGE->requires->css(new moodle_url('/local/bkgames/styles/game.css'));

echo $OUTPUT->header();
echo html_writer::tag('p', get_string('hubintro', 'local_bkgames'));

$games = [
    'doubleentry' => ['doubleentry', 'doubleentrydesc'],
    'taccount'    => ['taccount', 'taccountdesc'],
];

echo html_writer::start_div('bkgames-hub');
foreach ($games as $key => $strings) {
    $url = new moodle_url('/local/bkgames/play.php', ['game' => $key]);
    echo html_writer::start_div('bkgames-card');
    echo html_writer::tag('h3', get_string($strings[0], 'local_bkgames'));
    echo html_writer::tag('p', get_string($strings[1], 'local_bkgames'));
    echo html_writer::link($url, get_string('play', 'local_bkgames'), ['class' => 'btn btn-primary']);
    echo html_writer::end_div();
}
echo html_writer::end_div();

echo $OUTPUT->footer();
