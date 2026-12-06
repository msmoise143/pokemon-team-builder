import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography, useMediaQuery } from '@mui/material';
import { colors, visuallyHidden } from '../../theme/theme.js';
import { formatName, formatNumber } from '../../utils/format.js';
import { STATS } from '../../utils/stats.js';
import { buildTeamSummary } from '../../utils/teamSummary.js';
import Panel from '../layout/Panel.jsx';
import TypeChip from '../pokemon/TypeChip.jsx';

const dotted = `3px dotted ${colors.line}`;

// A section of the summary: a small muted h3 heading, then its content.
function Section({ title, children, sx }) {
  return (
    <Box sx={sx}>
      <Typography component="h3" variant="h4" sx={{ mb: 1.5, color: 'text.secondary', letterSpacing: '2px' }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

// A row of chips as a real list, so screen readers say how many there are.
function ChipList({ children }) {
  return (
    <Box component="ul" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, listStyle: 'none', p: 0, m: 0 }}>
      {children}
    </Box>
  );
}

const muted = { color: 'text.secondary' };

// The "Team summary" panel (team-desktop.png, team-mobile.png). Everything in it is worked
// out from `members` on every render (buildTeamSummary), so it can't get out of step
// with the team: add, remove or rename a member and it's already up to date.
export default function TeamSummary({ members }) {
  const summary = buildTeamSummary(members);
  const average = Math.round(summary.baseStatTotal / summary.memberCount);
  const wide = useMediaQuery((theme) => theme.breakpoints.up('md'));
  const typeCounts = Object.entries(summary.typeCounts);

  return (
    <Panel title="Team summary">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          columnGap: 4,
          rowGap: 3,
          px: 2.25,
          pt: 2.5,
          pb: 2.5,
        }}
      >
        <Section title="Types in team">
          <ChipList>
            {typeCounts.map(([type, count]) => (
              <li key={type}>
                {/* Seen as "FIRE × 1", heard as "Fire: 1 member". */}
                <TypeChip
                  type={type}
                  label={
                    <>
                      <span aria-hidden="true">{`${formatName(type)} × ${count}`}</span>
                      <Box component="span" sx={visuallyHidden}>
                        {`${formatName(type)}: ${count} ${count === 1 ? 'member' : 'members'}`}
                      </Box>
                    </>
                  }
                />
              </li>
            ))}
          </ChipList>
        </Section>

        <Section title="Shared types">
          {summary.sharedTypes.length > 0 ? (
            <Box component="ul" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, listStyle: 'none', p: 0, m: 0 }}>
              {summary.sharedTypes.map((type) => (
                <Box component="li" key={type} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <TypeChip type={type} />
                  <Typography component="span" sx={muted}>
                    on {summary.typeCounts[type]} members
                  </Typography>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography sx={muted}>No two members share a type.</Typography>
          )}
        </Section>

        <Section title="Weak to (2 or more members)">
          {summary.weaknesses.length > 0 ? (
            <Box component="ul" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, listStyle: 'none', p: 0, m: 0 }}>
              {summary.weaknesses.map(({ type, weakCount, resistCount }) => (
                <Box component="li" key={type} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  {/* Equal widths, so the counts line up in a column (as in the design). */}
                  <TypeChip type={type} sx={{ minWidth: 96, '& .MuiChip-label': { flex: 1, textAlign: 'center' } }} />
                  <Typography component="span" sx={muted}>
                    {weakCount} weak · {resistCount} resist
                  </Typography>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography sx={muted}>No shared weaknesses.</Typography>
          )}
        </Section>

        <Section title="Hits super-effectively">
          {summary.coverage.length > 0 ? (
            <ChipList>
              {summary.coverage.map((type) => (
                <li key={type}>
                  <TypeChip type={type} />
                </li>
              ))}
            </ChipList>
          ) : (
            <Typography sx={muted}>None of the team&apos;s types hits anything super-effectively.</Typography>
          )}
        </Section>

        <Section title="Stat totals" sx={{ gridColumn: '1 / -1' }}>
          {wide ? <StatTotalsRow summary={summary} average={average} /> : <StatTotalsList summary={summary} average={average} />}
        </Section>
      </Box>
    </Panel>
  );
}

// The caption describes the table to screen readers; the section heading already shows
// "Stat totals" on screen, so it isn't shown twice.
function Caption({ memberCount }) {
  return (
    <Box component="caption" sx={visuallyHidden}>
      {`Base stats added up across ${memberCount} team ${memberCount === 1 ? 'member' : 'members'}, with the average base stat total per member`}
    </Box>
  );
}

const headSx = {
  borderBottom: dotted,
  px: 0.5,
  pt: 0,
  pb: 1,
  textAlign: 'center',
  color: 'text.secondary',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '1px',
};
const valueSx = { border: 0, px: 0.5, py: 1.5, textAlign: 'center', fontSize: '2rem', lineHeight: 1.125, fontWeight: 700 };
const totalSx = { bgcolor: colors.badge, color: colors.ink }; // dark text on yellow, day and night

// From 900 px: one row, HP … Speed, Total (yellow), Average (team-desktop.png).
function StatTotalsRow({ summary, average }) {
  return (
    <Table sx={{ tableLayout: 'fixed' }}>
      <Caption memberCount={summary.memberCount} />
      <TableHead>
        <TableRow>
          {STATS.map((stat) => (
            <TableCell key={stat.key} scope="col" sx={headSx}>
              {/* Seen as "ATK", heard as "Attack". */}
              <span aria-hidden="true">{stat.shortLabel}</span>
              <Box component="span" sx={visuallyHidden}>
                {stat.label}
              </Box>
            </TableCell>
          ))}
          <TableCell scope="col" sx={headSx}>
            Total
          </TableCell>
          <TableCell scope="col" sx={headSx}>
            Average
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          {STATS.map((stat) => (
            <TableCell key={stat.key} sx={valueSx}>
              {formatNumber(summary.statTotals[stat.key])}
            </TableCell>
          ))}
          <TableCell sx={{ ...valueSx, ...totalSx }}>{formatNumber(summary.baseStatTotal)}</TableCell>
          <TableCell sx={valueSx}>{formatNumber(average)}</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

const listCellSx = { borderBottom: dotted, px: 0, py: 1.25, fontSize: '1rem', lineHeight: 1.25 };

// Below 900 px: one stat per row, "Stat | Team total" (team-mobile.png), so nothing
// has to scroll sideways on a phone.
function StatTotalsList({ summary, average }) {
  const rows = [
    ...STATS.map((stat) => ({ key: stat.key, label: stat.label, value: summary.statTotals[stat.key] })),
    { key: 'total', label: 'Total', value: summary.baseStatTotal, sx: totalSx },
    { key: 'average', label: 'Average', value: average },
  ];
  return (
    <Table>
      <Caption memberCount={summary.memberCount} />
      <TableHead>
        <TableRow>
          <TableCell scope="col" sx={{ ...listCellSx, color: 'text.secondary', fontWeight: 400 }}>
            Stat
          </TableCell>
          <TableCell scope="col" sx={{ ...listCellSx, color: 'text.secondary', fontWeight: 400, textAlign: 'right' }}>
            Team total
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.key} sx={row.sx}>
            {/* The Total row's cells take its dark text (a cell sets its own colour otherwise). */}
            <TableCell component="th" scope="row" sx={{ ...listCellSx, fontWeight: 700, pl: row.sx ? 1 : 0, ...(row.sx && { color: 'inherit' }) }}>
              {row.label}
            </TableCell>
            <TableCell sx={{ ...listCellSx, fontWeight: 700, textAlign: 'right', pr: row.sx ? 1 : 0, ...(row.sx && { color: 'inherit' }) }}>
              {formatNumber(row.value)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
