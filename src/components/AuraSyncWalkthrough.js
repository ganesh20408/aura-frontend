import React, { useMemo, useState } from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuraTheme } from '../theme/ThemeContext';

/**
 * Builds role-specific walkthrough steps for AURA Sync without exposing
 * private administrative or internal-only platform controls.
 */
export function buildAuraSyncSteps(user) {
  const role = user?.role || 'Student';
  const deptLabel = user?.department && user.department !== 'Administration' ? user.department : 'your department';
  const isInCharge = Boolean(user?.isPlacementInCharge);
  const isAdmin = role === 'Admin';
  const isFaculty = role === 'Faculty';

  const baseSteps = [
    {
      id: 'welcome',
      tabKey: 'dashboard',
      icon: '🚀',
      badge: `AURA SYNC • ${role.toUpperCase()}`,
      title: 'Welcome to AURA Sync',
      summary: `Your workspace is synced live for ${deptLabel}${user?.year ? ` (Year ${user.year})` : ''}.`,
      points: [
        'Use AURA Sync anytime from the side navigation panel above 1. Smart Dashboard.',
        'Jump straight into a full guided tour or pick any specific section below.',
        'Tap the Reload button in the sidebar anytime to refresh live feeds without restarting.'
      ]
    },
    {
      id: 'dashboard',
      tabKey: 'dashboard',
      icon: '⚡',
      badge: '1. SMART DASHBOARD',
      title: 'Personalized Feed & Plus Ultra Leaderboard',
      summary: 'See approved notes matched strictly to your department and year alongside top student mentors.',
      points: [
        'Notes uploaded for your exact department and year appear automatically on your Smart Feed.',
        'Earn Plus Ultra Points (PUP) and campus badges via verified notes, Q&A answers, and guides.'
      ]
    },
    {
      id: 'library',
      tabKey: 'library',
      icon: '📚',
      badge: '2. ACADEMIC LIBRARY',
      title: 'TRIZ Library & Zero-Download PDF Reader',
      summary: 'Materials are indexed by Course ▸ Semester ▸ Document Type for instant reading.',
      points: [
        'Read Lecture Notes, Question Banks, Lab Manuals, and Syllabi directly inside AURA.',
        'Verified materials display green faculty/senior approval badges for fast exam prep.'
      ]
    },
    {
      id: 'upload',
      tabKey: 'upload',
      icon: '☁️',
      badge: '8. UPLOAD HUB & AI TAGGER',
      title: 'AI Auto-Tagging PDF Uploads',
      summary: 'Share clean study notes or question papers with one-tap metadata extraction.',
      points: [
        'Upload PDFs securely and run AI Auto-Tagging to detect department, semester, type, and topics.',
        isFaculty || isAdmin
          ? 'Your Faculty/Admin uploads are auto-verified on submission with an official badge.'
          : '4-year and 5-year (ARCH / DS) curriculum limits are validated automatically.'
      ]
    },
    {
      id: 'qa_guides',
      tabKey: 'qa',
      icon: '💬',
      badge: '3 & 4. Q&A + SENIOR GUIDES',
      title: 'Club-Integrated Q&A & Rated Guides',
      summary: 'Ask department or extracurricular club questions and read 5-star senior advice.',
      points: [
        'Filter discussions across Tech, Non-Tech, Sports, Cultural, and Volunteering chapters.',
        'Upvote helpful solutions (+10 PUP) and rate senior experience guides out of 5 stars.'
      ]
    },
    {
      id: 'updates',
      tabKey: 'updates',
      icon: '💼',
      badge: '5. INTERN RADAR',
      title: 'Curated Internships with Dual Links',
      summary: 'Browse verified internship openings tailored to your department and year cohorts.',
      points: [
        'Open Official Application Website links directly, plus view the LinkedIn source post when available.',
        'Use the search bar inside Intern Radar to filter by company, role, stipend, or skill.'
      ]
    },
    {
      id: 'laura_search',
      tabKey: 'laura',
      icon: '🤖',
      badge: '7 & 9. LAURA AI & SEARCH',
      title: 'Ask LAURA AI & Global Omni-Search',
      summary: 'Query verified study resources with citation-backed answers or search across the whole campus.',
      points: [
        'Ask LAURA AI searches strictly verified: true archival notes to prevent unverified answers.',
        'Global AI Search scans Academic Library, Q&A threads, and Senior Guides together.'
      ]
    }
  ];

  if (isInCharge && !isAdmin) {
    baseSteps.push({
      id: 'incharge_reviews',
      tabKey: 'updates',
      icon: '📋',
      badge: 'INTERNSHIP IN-CHARGE WORKFLOW',
      title: '1-Tap Department Internship Reviews',
      summary: `As Department Internship In-Charge (${user?.placementDepartment || deptLabel}), approve or reject incoming leads.`,
      points: [
        'Open 5. Intern Radar → 1-Tap Reviews to inspect LinkedIn-ingested or submitted openings.',
        'Verify target years and tap Approve to broadcast instant push alerts to your department students.',
        'Create new manual openings under Intern Opening (leaving LinkedIn URL blank hides the LinkedIn button).'
      ]
    });
  }

  if (isFaculty) {
    baseSteps.push({
      id: 'faculty_tools',
      tabKey: 'notifications',
      icon: '📢',
      badge: 'FACULTY MENTOR CONTROLS',
      title: 'Verify Notes & Target Class Alerts',
      summary: 'Approve peer notes for your classes and broadcast targeted announcements.',
      points: [
        'Tap Verify on peer uploads to grant the green Verified badge and award +30 PUP.',
        'Send targeted alerts in Notifications across exact departments, years, and campus clubs.'
      ]
    });
  }

  if (isAdmin) {
    baseSteps.push(
      {
        id: 'admin_intern_hub',
        tabKey: 'updates',
        icon: '📋',
        badge: 'ADMIN INTERNSHIP ROUTING',
        title: 'Multi-Department 1-Tap Reviews & Openings',
        summary: 'Coordinate internship publishing across all 15 academic departments.',
        points: [
          'Review queued internships across departments or create verified openings in Intern Opening.',
          'Optional Original LinkedIn Post URL triggers dual buttons; manual posts without it stay clean.'
        ]
      },
      {
        id: 'admin_support_hub',
        tabKey: 'support',
        icon: '🛠️',
        badge: 'SUPPORT & FEEDBACK HUB',
        title: 'Bug Triage & Campus Alerts',
        summary: 'Resolve submitted user bug reports with device diagnostics and manage targeted broadcasts.',
        points: [
          'Inspect reporter OS, screen size, and screenshots inside Support and Feedback Hub.',
          'Broadcast multi-target announcements to specific departments, years, and club arrays.'
        ]
      }
    );
  } else {
    baseSteps.push({
      id: 'alerts_help',
      tabKey: 'help',
      icon: '🔔',
      badge: 'NOTIFICATIONS & HELP DESK',
      title: 'Targeted Alerts & Diagnostic Bug Reporting',
      summary: 'See why alerts matched your profile and attach screenshots for quick support.',
      points: [
        'Notifications highlight the exact department, year, or club trigger that matched you.',
        'Submit bug reports or feature feedback anytime from the Help & Report Bug tab.'
      ]
    });
  }

  return baseSteps;
}

/**
 * Interactive role-adaptive walkthrough modal for AURA Sync.
 */
export default function AuraSyncWalkthrough({
  visible,
  user,
  isFirstLoginAuto = false,
  onClose,
  onNavigateToTab
}) {
  const { theme } = useAuraTheme();
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === 'android' ? Math.max(insets.top, RNStatusBar.currentHeight || 20) : insets.top;

  const steps = useMemo(() => buildAuraSyncSteps(user), [user]);
  const [stepIndex, setStepIndex] = useState(0);
  const [viewMode, setViewMode] = useState('tour'); // 'tour' | 'sections'

  if (!visible) return null;

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)] || steps[0];
  const isLastStep = stepIndex >= steps.length - 1;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              marginTop: Math.max(topInset, 12),
              marginBottom: Math.max(insets.bottom, 12)
            }
          ]}
        >
          {/* Header */}
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={{ color: theme.accent, fontSize: 10, fontWeight: '800', letterSpacing: 0.8 }}>
                {isFirstLoginAuto ? 'FIRST-LOGIN GUIDED SETUP' : 'AURA SYNC • INTERACTIVE GUIDE'}
              </Text>
              <Text style={{ color: theme.text, fontSize: 17, fontWeight: '800', marginTop: 2 }}>
                🚀 AURA Sync Walkthrough
              </Text>
            </View>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Close AURA Sync walkthrough"
              style={[styles.closeBtn, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}
              onPress={onClose}
            >
              <Text style={{ color: theme.text, fontWeight: 'bold', fontSize: 13 }}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Mode Switcher: Guided Tour vs Jump to Section */}
          <View style={[styles.modeSwitch, { backgroundColor: theme.surfaceElevated }]}>
            <TouchableOpacity
              style={[
                styles.modeBtn,
                { backgroundColor: viewMode === 'tour' ? theme.primary : 'transparent' }
              ]}
              onPress={() => setViewMode('tour')}
            >
              <Text style={{ color: viewMode === 'tour' ? '#fff' : theme.textSecondary, fontWeight: '700', fontSize: 12 }}>
                🧭 Step-by-Step ({stepIndex + 1}/{steps.length})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.modeBtn,
                { backgroundColor: viewMode === 'sections' ? theme.primary : 'transparent' }
              ]}
              onPress={() => setViewMode('sections')}
            >
              <Text style={{ color: viewMode === 'sections' ? '#fff' : theme.textSecondary, fontWeight: '700', fontSize: 12 }}>
                🗂️ Pick a Feature ({steps.length})
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ maxHeight: 380 }} contentContainerStyle={{ padding: 16 }}>
            {viewMode === 'tour' ? (
              <View>
                {/* Progress Bar */}
                <View style={[styles.progressTrack, { backgroundColor: theme.surfaceElevated }]}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        backgroundColor: theme.primary,
                        width: `${Math.round(((stepIndex + 1) / steps.length) * 100)}%`
                      }
                    ]}
                  />
                </View>

                <View style={[styles.stepHero, { backgroundColor: theme.primarySoft, borderColor: theme.accent }]}>
                  <Text style={{ fontSize: 28, marginBottom: 6 }}>{currentStep.icon}</Text>
                  <Text style={{ color: theme.accent, fontSize: 10, fontWeight: '800', letterSpacing: 0.6 }}>
                    {currentStep.badge}
                  </Text>
                  <Text style={{ color: theme.text, fontSize: 17, fontWeight: '800', marginTop: 4 }}>
                    {currentStep.title}
                  </Text>
                  <Text style={{ color: theme.textSecondary, fontSize: 13, lineHeight: 19, marginTop: 6 }}>
                    {currentStep.summary}
                  </Text>
                </View>

                <View style={{ marginTop: 12, gap: 8 }}>
                  {currentStep.points.map((pt, idx) => (
                    <View
                      key={idx}
                      style={[
                        styles.pointRow,
                        { backgroundColor: theme.card, borderColor: theme.border }
                      ]}
                    >
                      <Text style={{ color: theme.primary, fontWeight: '800', marginRight: 8 }}>•</Text>
                      <Text style={{ flex: 1, color: theme.textSecondary, fontSize: 12.5, lineHeight: 18 }}>
                        {pt}
                      </Text>
                    </View>
                  ))}
                </View>

                {onNavigateToTab && (
                  <TouchableOpacity
                    style={[styles.jumpBtn, { borderColor: theme.accent, backgroundColor: theme.surfaceElevated }]}
                    onPress={() => {
                      onNavigateToTab(currentStep.tabKey);
                      onClose();
                    }}
                  >
                    <Text style={{ color: theme.accent, fontWeight: '700', fontSize: 12 }}>
                      Open This Section Now ↗
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            ) : (
              <View style={{ gap: 8 }}>
                <Text style={{ color: theme.textMuted, fontSize: 12, marginBottom: 4 }}>
                  Tap any feature below to inspect its quick guide or jump straight to that tab:
                </Text>
                {steps.map((st, idx) => (
                  <TouchableOpacity
                    key={st.id}
                    style={[
                      styles.sectionRow,
                      {
                        backgroundColor: idx === stepIndex ? theme.primarySoft : theme.card,
                        borderColor: idx === stepIndex ? theme.accent : theme.border
                      }
                    ]}
                    onPress={() => {
                      setStepIndex(idx);
                      setViewMode('tour');
                    }}
                  >
                    <Text style={{ fontSize: 20, marginRight: 10 }}>{st.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: theme.accent, fontSize: 9.5, fontWeight: '800' }}>{st.badge}</Text>
                      <Text style={{ color: theme.text, fontSize: 13, fontWeight: '700' }}>{st.title}</Text>
                      <Text style={{ color: theme.textMuted, fontSize: 11 }} numberOfLines={1}>
                        {st.summary}
                      </Text>
                    </View>
                    <Text style={{ color: theme.accent, fontWeight: 'bold', marginLeft: 8 }}>→</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </ScrollView>

          {/* Footer Navigation */}
          <View style={[styles.footer, { borderTopColor: theme.border }]}>
            <TouchableOpacity
              style={[styles.footerGhostBtn, { borderColor: theme.border }]}
              onPress={stepIndex > 0 && viewMode === 'tour' ? () => setStepIndex(stepIndex - 1) : onClose}
            >
              <Text style={{ color: theme.textSecondary, fontWeight: '700', fontSize: 12 }}>
                {stepIndex > 0 && viewMode === 'tour' ? '← Previous' : isFirstLoginAuto ? 'Skip Tour' : 'Close'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.footerPrimaryBtn, { backgroundColor: theme.primary }]}
              onPress={() => {
                if (viewMode === 'sections') {
                  setViewMode('tour');
                } else if (!isLastStep) {
                  setStepIndex(stepIndex + 1);
                } else {
                  onClose();
                }
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '800', fontSize: 13 }}>
                {viewMode === 'sections' ? 'View Selected Guide' : isLastStep ? '✓ Finish AURA Sync' : 'Next Step →'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16
  },
  card: {
    width: '100%',
    maxWidth: 520,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 10
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  modeSwitch: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 10,
    padding: 4
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center'
  },
  progressTrack: {
    height: 6,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12
  },
  progressFill: {
    height: '100%',
    borderRadius: 4
  },
  stepHero: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1
  },
  jumpBtn: {
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center'
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1
  },
  footerGhostBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1
  },
  footerPrimaryBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center'
  }
});
