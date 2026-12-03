<?php
// Plugin metadata. Moodle reads this to install and to detect upgrades.
defined('MOODLE_INTERNAL') || die();

$plugin->component = 'local_bkgames';   // Must match the folder name: local/bkgames.
$plugin->version   = 2026120300;        // Bump this (YYYYMMDDXX) whenever you change the plugin.
$plugin->requires  = 2021051700;        // Works on Moodle 3.11 and newer (kept low on purpose).
$plugin->maturity  = MATURITY_STABLE;
$plugin->release   = '1.0.0';
