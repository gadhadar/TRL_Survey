<?php
/**
 * TRL Assessment — Database Handler
 *
 * Manages the wp_trl_assessments table.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class TRL_Assessment_DB {

	/**
	 * Returns the full prefixed table name.
	 */
	public static function table_name(): string {
		global $wpdb;
		return $wpdb->prefix . 'trl_assessments';
	}

	/**
	 * Create the database table (called on plugin activation).
	 */
	public static function create_tables(): void {
		global $wpdb;
		$table      = self::table_name();
		$charset_collate = $wpdb->get_charset_collate();

		$sql = "CREATE TABLE {$table} (
			id              BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
			submission_date DATETIME           NOT NULL DEFAULT CURRENT_TIMESTAMP,
			tech_name       VARCHAR(255)        NOT NULL DEFAULT '',
			org_name        VARCHAR(255)        NOT NULL DEFAULT '',
			pi_name         VARCHAR(255)        NOT NULL DEFAULT '',
			sector          VARCHAR(100)        NOT NULL DEFAULT '',
			assess_date     DATE,
			cte_name        VARCHAR(255)        NOT NULL DEFAULT '',
			tech_desc       TEXT,
			pre_score       SMALLINT UNSIGNED   NOT NULL DEFAULT 0,
			anticipated_trl TINYINT UNSIGNED    NOT NULL DEFAULT 0,
			certified_trl   TINYINT UNSIGNED    NOT NULL DEFAULT 0,
			critical_passed SMALLINT UNSIGNED   NOT NULL DEFAULT 0,
			critical_total  SMALLINT UNSIGNED   NOT NULL DEFAULT 0,
			total_answered  SMALLINT UNSIGNED   NOT NULL DEFAULT 0,
			total_criteria  SMALLINT UNSIGNED   NOT NULL DEFAULT 0,
			gaps_json       LONGTEXT,
			l1_answers_json LONGTEXT,
			l2_answers_json LONGTEXT,
			user_id         BIGINT(20) UNSIGNED NOT NULL DEFAULT 0,
			user_ip         VARCHAR(45)         NOT NULL DEFAULT '',
			PRIMARY KEY (id),
			KEY certified_trl   (certified_trl),
			KEY anticipated_trl (anticipated_trl),
			KEY submission_date (submission_date)
		) {$charset_collate};";

		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		dbDelta( $sql );
	}

	/**
	 * Insert a new assessment record.
	 *
	 * @param array $data Associative array of column => value.
	 * @return int|false The new record ID, or false on failure.
	 */
	public static function insert_assessment( array $data ) {
		global $wpdb;

		// Validate/default assess_date
		if ( empty( $data['assess_date'] ) || ! preg_match( '/^\d{4}-\d{2}-\d{2}$/', $data['assess_date'] ) ) {
			$data['assess_date'] = current_time( 'Y-m-d' );
		}

		$inserted = $wpdb->insert(
			self::table_name(),
			array(
				'tech_name'        => $data['tech_name'],
				'org_name'         => $data['org_name'],
				'pi_name'          => $data['pi_name'],
				'sector'           => $data['sector'],
				'assess_date'      => $data['assess_date'],
				'cte_name'         => $data['cte_name'],
				'tech_desc'        => $data['tech_desc'],
				'pre_score'        => $data['pre_score'],
				'anticipated_trl'  => $data['anticipated_trl'],
				'certified_trl'    => $data['certified_trl'],
				'critical_passed'  => $data['critical_passed'],
				'critical_total'   => $data['critical_total'],
				'total_answered'   => $data['total_answered'],
				'total_criteria'   => $data['total_criteria'],
				'gaps_json'        => $data['gaps_json'],
				'l1_answers_json'  => $data['l1_answers_json'],
				'l2_answers_json'  => $data['l2_answers_json'],
				'user_id'          => $data['user_id'],
				'user_ip'          => $data['user_ip'],
			),
			array(
				'%s', '%s', '%s', '%s', '%s', '%s', '%s',
				'%d', '%d', '%d', '%d', '%d', '%d', '%d',
				'%s', '%s', '%s', '%d', '%s',
			)
		);

		return $inserted ? $wpdb->insert_id : false;
	}

	/**
	 * Get a list of assessments with pagination.
	 *
	 * @param array $args Optional. 'per_page', 'page', 'search', 'orderby', 'order'.
	 * @return array { 'items' => [...], 'total' => int }
	 */
	public static function get_assessments( array $args = [] ): array {
		global $wpdb;
		$table    = self::table_name();
		$per_page = max( 1, intval( $args['per_page'] ?? 20 ) );
		$page     = max( 1, intval( $args['page']     ?? 1  ) );
		$offset   = ( $page - 1 ) * $per_page;
		$orderby  = in_array( $args['orderby'] ?? '', [ 'submission_date', 'certified_trl', 'anticipated_trl', 'org_name', 'tech_name' ], true )
			? $args['orderby']
			: 'submission_date';
		$order    = strtoupper( $args['order'] ?? 'DESC' ) === 'ASC' ? 'ASC' : 'DESC';

		$where = '1=1';
		$params = [];

		if ( ! empty( $args['search'] ) ) {
			$where   .= ' AND (tech_name LIKE %s OR org_name LIKE %s OR pi_name LIKE %s)';
			$like     = '%' . $wpdb->esc_like( $args['search'] ) . '%';
			$params[] = $like;
			$params[] = $like;
			$params[] = $like;
		}

		// Total count
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$total_sql = "SELECT COUNT(*) FROM {$table} WHERE {$where}";
		$total     = $params
			// phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
			? (int) $wpdb->get_var( $wpdb->prepare( $total_sql, $params ) )
			// phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
			: (int) $wpdb->get_var( $total_sql );

		// Rows
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$rows_sql = "SELECT id, submission_date, tech_name, org_name, pi_name, sector, assess_date, certified_trl, anticipated_trl, pre_score, critical_passed, critical_total, total_answered, total_criteria
		             FROM {$table} WHERE {$where} ORDER BY {$orderby} {$order} LIMIT %d OFFSET %d";
		$params[] = $per_page;
		$params[] = $offset;
		// phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
		$items = $wpdb->get_results( $wpdb->prepare( $rows_sql, $params ) );

		return compact( 'items', 'total' );
	}

	/**
	 * Get a single assessment by ID.
	 *
	 * @param int $id
	 * @return object|null
	 */
	public static function get_assessment( int $id ) {
		global $wpdb;
		$table = self::table_name();
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		return $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id = %d", $id ) );
	}

	/**
	 * Delete an assessment by ID.
	 *
	 * @param int $id
	 * @return bool
	 */
	public static function delete_assessment( int $id ): bool {
		global $wpdb;
		return (bool) $wpdb->delete( self::table_name(), [ 'id' => $id ], [ '%d' ] );
	}
}
