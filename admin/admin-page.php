<?php
/**
 * TRL Assessment — Admin Pages
 */
if ( ! defined( 'ABSPATH' ) ) exit;

// ─────────────────────────────────────────────────────────────────────────────
//  SUBMISSIONS LIST PAGE
// ─────────────────────────────────────────────────────────────────────────────
function trl_assessment_render_submissions_page() {
	$search  = sanitize_text_field( $_GET['s']       ?? '' );
	$page    = max( 1, intval( $_GET['paged']  ?? 1 ) );
	$orderby = sanitize_text_field( $_GET['orderby'] ?? 'submission_date' );
	$order   = strtoupper( sanitize_text_field( $_GET['order'] ?? 'DESC' ) );

	$result  = TRL_Assessment_DB::get_assessments([
		'search'  => $search,
		'page'    => $page,
		'orderby' => $orderby,
		'order'   => $order,
	]);
	$items   = $result['items'];
	$total   = $result['total'];
	$pages   = ceil( $total / 20 );

	$deleted = isset( $_GET['deleted'] );

	// TRL colour map
	$trl_colors = [
		0 => '#999', 1 => '#c0392b', 2 => '#e74c3c', 3 => '#e67e22',
		4 => '#f39c12', 5 => '#e9b84d', 6 => '#8bc34a',
		7 => '#27ae60', 8 => '#16a085', 9 => '#1abc9c',
	];
	?>
	<div class="wrap">
		<h1 class="wp-heading-inline">TRL Assessment Submissions</h1>
		<hr class="wp-header-end">

		<?php if ( $deleted ) : ?>
			<div class="notice notice-success is-dismissible"><p>Assessment deleted.</p></div>
		<?php endif; ?>

		<!-- Search -->
		<form method="get" style="margin:16px 0;">
			<input type="hidden" name="page" value="trl-assessment-submissions">
			<p class="search-box">
				<input type="search" name="s" value="<?php echo esc_attr( $search ); ?>" placeholder="Search by tech, org, or PI…" style="width:280px;">
				<?php submit_button( 'Search', 'secondary', 'submit', false ); ?>
			</p>
		</form>

		<p>Total submissions: <strong><?php echo intval( $total ); ?></strong></p>

		<?php if ( empty( $items ) ) : ?>
			<p>No assessments found<?php echo $search ? ' matching your search' : ''; ?>.</p>
		<?php else : ?>
		<table class="wp-list-table widefat fixed striped">
			<thead>
				<tr>
					<th width="40">#</th>
					<th>Technology / Project</th>
					<th>Organization</th>
					<th>PI / Assessor</th>
					<th>Sector</th>
					<th width="110">Certified TRL</th>
					<th width="110">Anticipated</th>
					<th width="110">Score</th>
					<th width="150">Submitted</th>
					<th width="130">Actions</th>
				</tr>
			</thead>
			<tbody>
				<?php foreach ( $items as $row ) :
					$ctrl  = intval( $row->certified_trl );
					$atrl  = intval( $row->anticipated_trl );
					$color = $trl_colors[ $ctrl ] ?? '#999';
					$detail_url = admin_url( 'admin.php?page=trl-assessment-detail&id=' . intval( $row->id ) );
					$delete_url = wp_nonce_url(
						admin_url( 'admin.php?page=trl-assessment-submissions&action=trl_delete&id=' . intval( $row->id ) ),
						'trl_delete_' . intval( $row->id )
					);
				?>
				<tr>
					<td><?php echo intval( $row->id ); ?></td>
					<td><a href="<?php echo esc_url( $detail_url ); ?>"><strong><?php echo esc_html( $row->tech_name ?: '—' ); ?></strong></a></td>
					<td><?php echo esc_html( $row->org_name ?: '—' ); ?></td>
					<td><?php echo esc_html( $row->pi_name  ?: '—' ); ?></td>
					<td><?php echo esc_html( $row->sector   ?: '—' ); ?></td>
					<td>
						<span style="display:inline-block;background:<?php echo esc_attr( $color ); ?>;color:#fff;border-radius:20px;padding:2px 12px;font-weight:700;font-size:.85rem;">
							TRL <?php echo $ctrl > 0 ? intval( $ctrl ) : '—'; ?>
						</span>
					</td>
					<td>TRL <?php echo $atrl > 0 ? intval( $atrl ) : '—'; ?></td>
					<td><?php echo intval( $row->pre_score ); ?> / 130</td>
					<td><?php echo esc_html( wp_date( 'd M Y H:i', strtotime( $row->submission_date ) ) ); ?></td>
					<td>
						<a href="<?php echo esc_url( $detail_url ); ?>">View</a> |
						<a href="<?php echo esc_url( $delete_url ); ?>" onclick="return confirm('Delete this assessment permanently?')" style="color:#c0392b;">Delete</a>
					</td>
				</tr>
				<?php endforeach; ?>
			</tbody>
		</table>

		<!-- Pagination -->
		<?php if ( $pages > 1 ) : ?>
		<div class="tablenav bottom">
			<div class="tablenav-pages">
				<?php
				echo paginate_links( [
					'base'      => add_query_arg( 'paged', '%#%' ),
					'format'    => '',
					'prev_text' => '&laquo;',
					'next_text' => '&raquo;',
					'total'     => $pages,
					'current'   => $page,
				] );
				?>
			</div>
		</div>
		<?php endif; ?>
		<?php endif; ?>
	</div>
	<?php
}

// ─────────────────────────────────────────────────────────────────────────────
//  SINGLE SUBMISSION DETAIL PAGE
// ─────────────────────────────────────────────────────────────────────────────
function trl_assessment_render_detail_page() {
	$id  = intval( $_GET['id'] ?? 0 );
	$rec = $id ? TRL_Assessment_DB::get_assessment( $id ) : null;

	if ( ! $rec ) {
		echo '<div class="wrap"><p>Assessment not found. <a href="' . esc_url( admin_url( 'admin.php?page=trl-assessment-submissions' ) ) . '">← Back to list</a></p></div>';
		return;
	}

	$trl_labels = [
		0 => '—', 1 => 'Basic Technology Research', 2 => 'Research to Prove Feasibility',
		3 => 'Research to Prove Feasibility', 4 => 'Technology Demonstration',
		5 => 'Technology Demonstration', 6 => 'Technology Demonstration',
		7 => 'System Commissioning', 8 => 'System Commissioning', 9 => 'System Operations',
	];
	$ctrl  = intval( $rec->certified_trl );
	$atrl  = intval( $rec->anticipated_trl );
	$trl_colors = [
		0 => '#999', 1 => '#c0392b', 2 => '#e74c3c', 3 => '#e67e22',
		4 => '#f39c12', 5 => '#e9b84d', 6 => '#8bc34a',
		7 => '#27ae60', 8 => '#16a085', 9 => '#1abc9c',
	];
	$color = $trl_colors[ $ctrl ] ?? '#999';

	$gaps        = json_decode( $rec->gaps_json       ?: '[]', true );
	$l2_answers  = json_decode( $rec->l2_answers_json ?: '{}', true );
	$l1_answers  = json_decode( $rec->l1_answers_json ?: '{}', true );

	$back_url    = admin_url( 'admin.php?page=trl-assessment-submissions' );
	$delete_url  = wp_nonce_url(
		admin_url( 'admin.php?page=trl-assessment-submissions&action=trl_delete&id=' . $id ),
		'trl_delete_' . $id
	);
	?>
	<div class="wrap">
		<h1>Assessment #<?php echo intval( $id ); ?>: <?php echo esc_html( $rec->tech_name ?: 'Unnamed' ); ?></h1>
		<p>
			<a href="<?php echo esc_url( $back_url ); ?>" class="button">← Back to list</a>
			&nbsp;
			<a href="<?php echo esc_url( $delete_url ); ?>" class="button button-link-delete" onclick="return confirm('Delete permanently?')">Delete</a>
		</p>

		<!-- Summary Box -->
		<div style="background:#fff;border:1px solid #ddd;border-radius:8px;padding:20px;margin-bottom:20px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;">
			<div>
				<div style="font-size:.72rem;color:#888;margin-bottom:3px;">Certified TRL</div>
				<span style="display:inline-block;background:<?php echo esc_attr( $color ); ?>;color:#fff;border-radius:20px;padding:3px 14px;font-weight:800;font-size:1.1rem;">
					TRL <?php echo $ctrl > 0 ? intval( $ctrl ) : '—'; ?>
				</span>
				<div style="font-size:.8rem;color:#555;margin-top:4px;"><?php echo esc_html( $trl_labels[ $ctrl ] ?? '' ); ?></div>
			</div>
			<div>
				<div style="font-size:.72rem;color:#888;margin-bottom:3px;">Anticipated TRL</div>
				<strong>TRL <?php echo $atrl > 0 ? intval( $atrl ) : '—'; ?></strong>
				<div style="font-size:.8rem;color:#555;margin-top:4px;"><?php echo esc_html( $trl_labels[ $atrl ] ?? '' ); ?></div>
			</div>
			<div>
				<div style="font-size:.72rem;color:#888;margin-bottom:3px;">Pre-Assessment Score</div>
				<strong><?php echo intval( $rec->pre_score ); ?> / 130</strong>
			</div>
			<div>
				<div style="font-size:.72rem;color:#888;margin-bottom:3px;">Critical Criteria</div>
				<strong><?php echo intval( $rec->critical_passed ); ?> / <?php echo intval( $rec->critical_total ); ?> passed</strong>
			</div>
			<div>
				<div style="font-size:.72rem;color:#888;margin-bottom:3px;">Total Criteria Answered</div>
				<strong><?php echo intval( $rec->total_answered ); ?> / <?php echo intval( $rec->total_criteria ); ?></strong>
			</div>
			<div>
				<div style="font-size:.72rem;color:#888;margin-bottom:3px;">Submitted</div>
				<strong><?php echo esc_html( wp_date( 'd M Y H:i', strtotime( $rec->submission_date ) ) ); ?></strong>
			</div>
		</div>

		<!-- Tech Info -->
		<h2>Technology Details</h2>
		<table class="widefat fixed striped" style="margin-bottom:20px;">
			<tbody>
				<tr><th width="200">Technology Name</th><td><?php echo esc_html( $rec->tech_name ); ?></td></tr>
				<tr><th>Organization</th><td><?php echo esc_html( $rec->org_name ); ?></td></tr>
				<tr><th>Principal Investigator</th><td><?php echo esc_html( $rec->pi_name ); ?></td></tr>
				<tr><th>Sector</th><td><?php echo esc_html( $rec->sector ); ?></td></tr>
				<tr><th>Assessment Date</th><td><?php echo esc_html( $rec->assess_date ); ?></td></tr>
				<tr><th>Critical Technology Element</th><td><?php echo esc_html( $rec->cte_name ); ?></td></tr>
				<tr><th>Description</th><td><?php echo nl2br( esc_html( $rec->tech_desc ) ); ?></td></tr>
			</tbody>
		</table>

		<!-- Gaps -->
		<?php if ( ! empty( $gaps ) ) : ?>
		<h2>Critical Gaps (<?php echo count( $gaps ); ?>)</h2>
		<table class="widefat fixed striped" style="margin-bottom:20px;">
			<thead><tr><th width="60">TRL</th><th width="60">Cat</th><th>Criterion</th><th>Documentation Required</th></tr></thead>
			<tbody>
				<?php foreach ( $gaps as $g ) : ?>
				<tr style="background:#fff8f8;">
					<td><strong style="color:<?php echo esc_attr( $trl_colors[ $g['trl'] ] ?? '#999' ); ?>;">TRL <?php echo intval( $g['trl'] ); ?></strong></td>
					<td><span style="font-weight:700;"><?php echo esc_html( $g['cat'] ); ?></span></td>
					<td><?php echo esc_html( $g['q'] ); ?></td>
					<td><em><?php echo esc_html( $g['doc'] ); ?></em></td>
				</tr>
				<?php endforeach; ?>
			</tbody>
		</table>
		<?php endif; ?>

		<!-- Raw JSON (collapsible) -->
		<details style="margin-top:20px;">
			<summary style="cursor:pointer;font-weight:600;">Raw Answer Data (JSON)</summary>
			<div style="background:#f5f5f5;border:1px solid #ddd;border-radius:6px;padding:14px;margin-top:10px;overflow:auto;max-height:400px;">
				<strong>Level 1 Answers:</strong><br>
				<pre style="font-size:.78rem;margin:0;"><?php echo esc_html( json_encode( $l1_answers, JSON_PRETTY_PRINT ) ); ?></pre>
				<br><strong>Level 2 Answers:</strong><br>
				<pre style="font-size:.78rem;margin:0;"><?php echo esc_html( json_encode( $l2_answers, JSON_PRETTY_PRINT ) ); ?></pre>
			</div>
		</details>
	</div>
	<?php
}
