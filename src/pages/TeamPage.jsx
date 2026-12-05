import { Box, Button, Stack, Typography } from '@mui/material';
import { useEffect, useId, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import EmptyState from '../components/feedback/EmptyState.jsx';
import FeedbackSnackbar from '../components/feedback/FeedbackSnackbar.jsx';
import { PixelEmptyTeamIcon } from '../components/icons/PixelIcons.jsx';
import Panel from '../components/layout/Panel.jsx';
import { cardGridSx } from '../components/pokemon/cardStyles.js';
import EmptySlotCard from '../components/team/EmptySlotCard.jsx';
import NicknameDialog from '../components/team/NicknameDialog.jsx';
import TeamMemberCard from '../components/team/TeamMemberCard.jsx';
import TeamNameForm from '../components/team/TeamNameForm.jsx';
import { MAX_TEAM_SIZE } from '../context/teamReducer.js';
import { useFeedback } from '../hooks/useFeedback.js';
import { useTeam } from '../hooks/useTeam.js';
import { visuallyHidden } from '../theme/theme.js';
import { formatMemberName } from '../utils/format.js';

// The team page (team-desktop.png, team-mobile.png): the team panel, then all six slots
// (members first, then empty ones) in one list, then the summary.
export default function TeamPage() {
  const { team, removeMember, renameTeam, setNickname } = useTeam();
  const [feedback, showFeedback] = useFeedback();
  const membersHeadingId = useId();
  const count = team.members.length;
  const emptySlots = Array.from({ length: MAX_TEAM_SIZE - count }, (_, index) => count + index + 1);

  // A removed member's card (and its focused Remove button) disappears. Keyboard focus
  // would fall back to the top of the page, so it's moved on purpose: to the "Members"
  // heading, or to "Browse the Pokédex" when the team is now empty.
  const membersHeadingRef = useRef(null);
  const browseRef = useRef(null);
  const focusAfterRemove = useRef(false);
  useEffect(() => {
    if (focusAfterRemove.current) {
      focusAfterRemove.current = false;
      (membersHeadingRef.current ?? browseRef.current)?.focus();
    }
  }, [count]);

  function handleRename(name) {
    renameTeam(name);
    showFeedback('Team name saved');
  }

  // The nickname dialog: which member it's for, and whether it's open. The member stays
  // set while it closes, so its title doesn't go blank during the closing animation.
  const [nicknameDialog, setNicknameDialog] = useState({ open: false, member: null });

  function closeNicknameDialog() {
    setNicknameDialog((dialog) => ({ ...dialog, open: false }));
  }

  function handleSaveNickname(member, nickname) {
    setNickname(member.id, nickname);
    closeNicknameDialog();
    showFeedback(
      nickname
        ? `Nickname saved: ${formatMemberName({ ...member, nickname })}`
        : `${member.displayName} has no nickname now`,
    );
  }

  function handleRemove(member) {
    focusAfterRemove.current = true;
    removeMember(member.id);
    showFeedback(`${formatMemberName(member)} removed from your team (${count - 1}/${MAX_TEAM_SIZE})`);
  }

  return (
    <>
      <title>My team · Pokémon Team Builder</title>
      <Stack spacing={3}>
        <Panel title="My team" titleComponent="h1">
          {/* The Clear team button (3.10) goes beside Save name. */}
          <Box sx={{ p: 2.5 }}>
            <TeamNameForm initialName={team.name} onSave={handleRename} />
          </Box>
        </Panel>

        {count === 0 ? (
          <EmptyState
            icon={<PixelEmptyTeamIcon sx={{ width: 82, height: 52 }} />}
            title="Your team is empty"
            action={
              <Button ref={browseRef} variant="contained" component={RouterLink} to="/">
                Browse the Pokédex
              </Button>
            }
          />
        ) : (
          <>
            <Box component="section" aria-labelledby={membersHeadingId}>
              <Typography
                ref={membersHeadingRef}
                id={membersHeadingId}
                tabIndex={-1} // focusable by code (after a Remove), not by Tab
                component="h2"
                variant="h2"
                sx={{ mb: 2 }}
              >
                Members{' '}
                {/* Seen as "2/6", heard as "2 of 6". */}
                <Box component="span" aria-hidden="true" sx={{ color: 'text.secondary' }}>
                  {count}/{MAX_TEAM_SIZE}
                </Box>
                <Box component="span" sx={visuallyHidden}>
                  {count} of {MAX_TEAM_SIZE}
                </Box>
              </Typography>

              {/* One list of six: screen readers announce "list, 6 items". */}
              <Box component="ul" sx={cardGridSx}>
                {team.members.map((member) => (
                  <Box component="li" key={member.id} sx={{ minWidth: 0 }}>
                    <TeamMemberCard
                      member={member}
                      onRemove={handleRemove}
                      onEditNickname={(selected) => setNicknameDialog({ open: true, member: selected })}
                    />
                  </Box>
                ))}
                {emptySlots.map((slot) => (
                  <Box component="li" key={`slot-${slot}`} sx={{ minWidth: 0 }}>
                    <EmptySlotCard slot={slot} />
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Filled in by steps 3.11–3.13. */}
            <Panel title="Team summary">
              <Typography sx={{ p: 2.5, color: 'text.secondary' }}>
                Types, weaknesses and stat totals for your team will appear here.
              </Typography>
            </Panel>
          </>
        )}
      </Stack>
      <NicknameDialog
        open={nicknameDialog.open}
        member={nicknameDialog.member}
        onSave={handleSaveNickname}
        onClose={closeNicknameDialog}
      />
      <FeedbackSnackbar {...feedback} />
    </>
  );
}
