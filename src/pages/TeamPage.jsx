import { Box, Button, Stack, Typography } from '@mui/material';
import { useEffect, useId, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import ConfirmDialog from '../components/feedback/ConfirmDialog.jsx';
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
  const { team, removeMember, renameTeam, setNickname, clearTeam } = useTeam();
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

  // The Clear team confirmation. Its message is written when it opens, so it doesn't
  // change to "0 Pokémon" during the closing animation after the team is cleared.
  const [clearDialog, setClearDialog] = useState({ open: false, message: '' });

  function openClearDialog() {
    const what = count === 1 ? formatMemberName(team.members[0]) : `all ${count} Pokémon`;
    setClearDialog({ open: true, message: `This removes ${what} from "${team.name}". It can't be undone.` });
  }

  function closeClearDialog() {
    setClearDialog((dialog) => ({ ...dialog, open: false }));
  }

  function handleClearTeam() {
    focusAfterRemove.current = true; // the Clear team button disappears: focus goes to "Browse the Pokédex"
    clearTeam();
    closeClearDialog();
    showFeedback('Team cleared');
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
          <Box sx={{ p: 2.5 }}>
            <TeamNameForm initialName={team.name} onSave={handleRename}>
              {/* Only when there's something to clear. */}
              {count > 0 && (
                <Button variant="outlined" onClick={openClearDialog} sx={{ color: 'primary.main' }}>
                  Clear team
                </Button>
              )}
            </TeamNameForm>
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
      <ConfirmDialog
        open={clearDialog.open}
        title="Clear your team?"
        message={clearDialog.message}
        cancelLabel="Keep team"
        confirmLabel="Clear team"
        onConfirm={handleClearTeam}
        onClose={closeClearDialog}
      />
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
