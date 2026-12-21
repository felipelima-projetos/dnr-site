<?php
/**
 * Plugin Name: DNR para Elementor
 * Description: Estilos, animações (GSAP) e imagens dos templates da DNR Sociedade de Advogados.
 * Version: 1.0.0
 * Requires at least: 6.4
 * Requires PHP: 7.4
 */

defined( 'ABSPATH' ) || exit;

add_action( 'wp_enqueue_scripts', function () {
	$url = plugin_dir_url( __FILE__ );
	$dir = plugin_dir_path( __FILE__ );

	wp_enqueue_style( 'dnr-fontes', 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300..600&family=Schibsted+Grotesk:wght@400..600&display=swap', array(), null );
	wp_enqueue_style( 'dnr', $url . 'css/dnr.css', array(), filemtime( $dir . 'css/dnr.css' ) );

	wp_enqueue_script( 'dnr-gsap', $url . 'js/gsap.min.js', array(), '3', true );
	wp_enqueue_script( 'dnr-scrolltrigger', $url . 'js/ScrollTrigger.min.js', array( 'dnr-gsap' ), '3', true );
	wp_enqueue_script( 'dnr-splittext', $url . 'js/SplitText.min.js', array( 'dnr-gsap' ), '3', true );
	wp_enqueue_script( 'dnr', $url . 'js/dnr.js', array( 'dnr-scrolltrigger', 'dnr-splittext' ), filemtime( $dir . 'js/dnr.js' ), true );
}, 20 );
