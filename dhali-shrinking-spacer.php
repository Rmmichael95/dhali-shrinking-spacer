<?php
/**
 * Plugin Name: Dhali Shrinking Spacer
 * Description: Adds a shrinking toggle to the core WordPress Spacer block for native flexbox row wrapping.
 * Version: 1.0.0
 * Author: Dhali
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

/**
 * Enqueue the React extension for the block editor.
 */
function dhali_enqueue_spacer_extension() {
	$asset_file = plugin_dir_path( __FILE__ ) . 'build/index.asset.php';

	if ( file_exists( $asset_file ) ) {
		$assets = include $asset_file;
		wp_enqueue_script(
			'dhali-shrinking-spacer-editor',
			plugins_url( 'build/index.js', __FILE__ ),
			$assets['dependencies'],
			$assets['version'],
			true
		);
	}
}
add_action( 'enqueue_block_editor_assets', 'dhali_enqueue_spacer_extension' );

/**
 * Enqueue the flexbox CSS on both the frontend and the block editor.
 */
function dhali_enqueue_spacer_styles() {
	wp_enqueue_style(
		'dhali-shrinking-spacer-style',
		plugins_url( 'style.css', __FILE__ ),
		array(),
		'1.0.0'
	);
}
add_action( 'wp_enqueue_scripts', 'dhali_enqueue_spacer_styles' );
add_action( 'enqueue_block_assets', 'dhali_enqueue_spacer_styles' );
