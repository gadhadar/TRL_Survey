<?php
/**
 * Plugin Name:       TRL Assessment Tool
 * Plugin URI:        https://ethinamane.com/trl-assessment/
 * Description:       An interactive Technology Readiness Level (TRL) assessment tool based on the National Technology Readiness Assessment Framework (NTRAF), developed by CII at the behest of the Office of the Principal Scientific Adviser to the Government of India. An Ethinamane Foundation initiative. Embed with [trl_assessment].
 * Version:           0.1
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Ethinamane Foundation
 * Author URI:        https://ethinamane.com
 * License:           GPL v2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       trl-assessment
 * Domain Path:       /languages
 *
 * Framework Reference:
 * National Technology Readiness Assessment Framework (NTRAF), December 2025
 * Office of the Principal Scientific Adviser to the Government of India
 * https://psa.gov.in/CMS/web/sites/default/files/publication/National%20Technology%20Readiness%20Assessment%20Framework_Final.pdf
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

// ─────────────────────────────────────────────────────────────────────────────
//  CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
define( 'TRL_ASSESSMENT_VERSION',  '0.1' );
define( 'TRL_ASSESSMENT_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'TRL_ASSESSMENT_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'TRL_ASSESSMENT_DB_VERSION', '1.0' );

// ─────────────────────────────────────────────────────────────────────────────
//  INCLUDE CLASSES
// ─────────────────────────────────────────────────────────────────────────────
require_once TRL_ASSESSMENT_PLUGIN_DIR . 'includes/class-trl-db.php';

// ─────────────────────────────────────────────────────────────────────────────
//  ACTIVATION / DEACTIVATION
// ─────────────────────────────────────────────────────────────────────────────
register_activation_hook( __FILE__, 'trl_assessment_activate' );
function trl_assessment_activate() {
	TRL_Assessment_DB::create_tables();
	update_option( 'trl_assessment_db_version', TRL_ASSESSMENT_DB_VERSION );
}

register_deactivation_hook( __FILE__, 'trl_assessment_deactivate' );
function trl_assessment_deactivate() {
	// No table drop on deactivation — preserve data.
}

// ─────────────────────────────────────────────────────────────────────────────
//  ENQUEUE ASSETS — only when shortcode is on the page
// ─────────────────────────────────────────────────────────────────────────────
function trl_assessment_enqueue_assets() {
	// Enqueue conditionally — set via shortcode flag
	if ( ! isset( $GLOBALS['trl_assessment_shortcode_active'] ) ) {
		return;
	}

	wp_enqueue_style(
		'trl-assessment',
		TRL_ASSESSMENT_PLUGIN_URL . 'assets/css/trl-assessment.css',
		array(),
		TRL_ASSESSMENT_VERSION
	);

	wp_enqueue_script(
		'trl-assessment',
		TRL_ASSESSMENT_PLUGIN_URL . 'assets/js/trl-assessment.js',
		array(),
		TRL_ASSESSMENT_VERSION,
		true  // load in footer
	);

	// Pass AJAX URL and nonce to JS
	wp_localize_script(
		'trl-assessment',
		'trlAssessmentData',
		array(
			'ajaxUrl' => admin_url( 'admin-ajax.php' ),
			'nonce'   => wp_create_nonce( 'trl_assessment_save' ),
		)
	);

	// Print CSS to hide WP chrome when printing
	wp_add_inline_style( 'trl-assessment', '
		@media print {
			#wpadminbar, .site-header, header, footer, .site-footer,
			nav, .navigation, .sidebar, aside, #sidebar,
			.wp-block-template-part, .entry-header, .entry-footer,
			.site-branding, .menu-primary-container { display: none !important; }
			.entry-content, .wp-site-blocks, main, article { padding: 0 !important; margin: 0 !important; }
		}
	' );
}
add_action( 'wp_enqueue_scripts', 'trl_assessment_enqueue_assets' );

// ─────────────────────────────────────────────────────────────────────────────
//  SHORTCODE: [trl_assessment]
// ─────────────────────────────────────────────────────────────────────────────
function trl_assessment_shortcode( $atts ) {
	// Flag that we need assets
	$GLOBALS['trl_assessment_shortcode_active'] = true;

	ob_start();
	include TRL_ASSESSMENT_PLUGIN_DIR . 'templates/assessment.php';
	return ob_get_clean();
}
add_shortcode( 'trl_assessment', 'trl_assessment_shortcode' );

// ─────────────────────────────────────────────────────────────────────────────
//  AJAX: SAVE ASSESSMENT TO DATABASE
// ─────────────────────────────────────────────────────────────────────────────
function trl_assessment_save_handler() {
	// Verify nonce
	if ( ! isset( $_POST['nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['nonce'] ) ), 'trl_assessment_save' ) ) {
		wp_send_json_error( array( 'message' => 'Security check failed.' ), 403 );
		return;
	}

	$data = array(
		'tech_name'        => sanitize_text_field( wp_unslash( $_POST['tech_name']        ?? '' ) ),
		'org_name'         => sanitize_text_field( wp_unslash( $_POST['org_name']         ?? '' ) ),
		'pi_name'          => sanitize_text_field( wp_unslash( $_POST['pi_name']          ?? '' ) ),
		'sector'           => sanitize_text_field( wp_unslash( $_POST['sector']           ?? '' ) ),
		'assess_date'      => sanitize_text_field( wp_unslash( $_POST['assess_date']      ?? '' ) ),
		'cte_name'         => sanitize_text_field( wp_unslash( $_POST['cte_name']         ?? '' ) ),
		'tech_desc'        => sanitize_textarea_field( wp_unslash( $_POST['tech_desc']    ?? '' ) ),
		'pre_score'        => intval( $_POST['pre_score']        ?? 0 ),
		'anticipated_trl'  => intval( $_POST['anticipated_trl']  ?? 0 ),
		'certified_trl'    => intval( $_POST['certified_trl']    ?? 0 ),
		'critical_passed'  => intval( $_POST['critical_passed']  ?? 0 ),
		'critical_total'   => intval( $_POST['critical_total']   ?? 0 ),
		'total_answered'   => intval( $_POST['total_answered']   ?? 0 ),
		'total_criteria'   => intval( $_POST['total_criteria']   ?? 0 ),
		'gaps_json'        => wp_kses_post( wp_unslash( $_POST['gaps_json']        ?? '[]' ) ),
		'l1_answers_json'  => wp_kses_post( wp_unslash( $_POST['l1_answers_json']  ?? '{}' ) ),
		'l2_answers_json'  => wp_kses_post( wp_unslash( $_POST['l2_answers_json']  ?? '{}' ) ),
		'user_id'          => get_current_user_id(),
		'user_ip'          => sanitize_text_field( $_SERVER['REMOTE_ADDR'] ?? '' ),
	);

	$record_id = TRL_Assessment_DB::insert_assessment( $data );

	if ( $record_id ) {
		wp_send_json_success( array(
			'message'   => 'Assessment saved successfully.',
			'record_id' => $record_id,
		) );
	} else {
		wp_send_json_error( array( 'message' => 'Failed to save assessment.' ), 500 );
	}
}
add_action( 'wp_ajax_trl_save_assessment',        'trl_assessment_save_handler' );
add_action( 'wp_ajax_nopriv_trl_save_assessment', 'trl_assessment_save_handler' );

// ─────────────────────────────────────────────────────────────────────────────
//  ADMIN MENU
// ─────────────────────────────────────────────────────────────────────────────
function trl_assessment_admin_menu() {
	add_menu_page(
		__( 'TRL Assessments', 'trl-assessment' ),
		__( 'TRL Assessments', 'trl-assessment' ),
		'manage_options',
		'trl-assessment-submissions',
		'trl_assessment_admin_page_render',
		'dashicons-chart-bar',
		58
	);

	add_submenu_page(
		'trl-assessment-submissions',
		__( 'All Submissions', 'trl-assessment' ),
		__( 'All Submissions', 'trl-assessment' ),
		'manage_options',
		'trl-assessment-submissions',
		'trl_assessment_admin_page_render'
	);

	add_submenu_page(
		'trl-assessment-submissions',
		__( 'View Single Submission', 'trl-assessment' ),
		__( 'View Detail', 'trl-assessment' ),
		'manage_options',
		'trl-assessment-detail',
		'trl_assessment_admin_detail_render'
	);
}
add_action( 'admin_menu', 'trl_assessment_admin_menu' );

function trl_assessment_admin_page_render() {
	require_once TRL_ASSESSMENT_PLUGIN_DIR . 'admin/admin-page.php';
	trl_assessment_render_submissions_page();
}

function trl_assessment_admin_detail_render() {
	require_once TRL_ASSESSMENT_PLUGIN_DIR . 'admin/admin-page.php';
	trl_assessment_render_detail_page();
}

// ─────────────────────────────────────────────────────────────────────────────
//  ADMIN: DELETE SUBMISSION (action handler)
// ─────────────────────────────────────────────────────────────────────────────
function trl_assessment_handle_delete() {
	if (
		isset( $_GET['action'], $_GET['id'], $_GET['_wpnonce'] ) &&
		$_GET['action'] === 'trl_delete' &&
		wp_verify_nonce( sanitize_text_field( wp_unslash( $_GET['_wpnonce'] ) ), 'trl_delete_' . intval( $_GET['id'] ) )
	) {
		if ( current_user_can( 'manage_options' ) ) {
			TRL_Assessment_DB::delete_assessment( intval( $_GET['id'] ) );
			wp_redirect( admin_url( 'admin.php?page=trl-assessment-submissions&deleted=1' ) );
			exit;
		}
	}
}
add_action( 'admin_init', 'trl_assessment_handle_delete' );
