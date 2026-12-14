import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DepthLevel, RevisionCard, SkillTrack, TheoryLanguage } from '../types/academy';
import { getLevelForXp } from '../data/colors';

export interface AcademyState {
  ethicsAccepted: boolean;
  onboardingComplete: boolean;
  skillTrack: SkillTrack;
  recommendedModuleId: string;
  userName: string;
  xp: number;
  streak: number;
  lastActiveDate: string;
  completedLessons: Record<string, boolean>;
  struggledLessons: string[];
  unlockedBadges: string[];
  pendingBadgeModal: string | null;
  pendingLevelUp: string | null;
  notes: Record<string, string>;
  revisionDeck: RevisionCard[];
  theoryLang: TheoryLanguage;
  depthLevel: DepthLevel;
  reducedMotionOverride: boolean;
  lastVisitedLesson: { moduleId: string; lessonId: string } | null;
  capstonePassed: boolean;

  acceptEthics: () => void;
  completeOnboarding: (track: SkillTrack, recommendedModuleId: string, name?: string) => void;
  setUserName: (name: string) => void;
  setTheoryLang: (lang: TheoryLanguage) => void;
  setDepthLevel: (depth: DepthLevel) => void;
  toggleReducedMotion: () => void;
  setLastVisitedLesson: (moduleId: string, lessonId: string) => void;
  markStruggled: (lessonId: string) => void;
  saveNote: (lessonId: string, markdown: string) => void;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string, moduleId: string, xpReward: number, recapCard: Omit<RevisionCard, 'easeBox' | 'nextReviewAt'>, moduleLessonIds: string[], moduleBadgeId: string) => void;
  unlockBadge: (badgeId: string) => void;
  dismissBadgeModal: () => void;
  dismissLevelUp: () => void;
  reviewRevisionCard: (cardId: string, knewIt: boolean) => void;
  setCapstonePassed: () => void;
  resetProgress: () => void;
}

const todayStr = () => new Date().toISOString().slice(0, 10);

export const useAcademyStore = create<AcademyState>()(
  persist(
    (set, get) => ({
      ethicsAccepted: false,
      onboardingComplete: false,
      skillTrack: 'beginner',
      recommendedModuleId: 'mod-00',
      userName: 'Cyber Learner',
      xp: 0,
      streak: 1,
      lastActiveDate: todayStr(),
      completedLessons: {},
      struggledLessons: [],
      unlockedBadges: [],
      pendingBadgeModal: null,
      pendingLevelUp: null,
      notes: {},
      revisionDeck: [],
      theoryLang: 'both',
      depthLevel: 'normal',
      reducedMotionOverride: false,
      lastVisitedLesson: null,
      capstonePassed: false,

      acceptEthics: () => set({ ethicsAccepted: true }),

      completeOnboarding: (track, recommendedModuleId, name) =>
        set((state) => ({
          onboardingComplete: true,
          ethicsAccepted: true,
          skillTrack: track,
          recommendedModuleId,
          userName: name?.trim() ? name.trim() : state.userName,
        })),

      setUserName: (userName) => set({ userName }),
      setTheoryLang: (theoryLang) => set({ theoryLang }),
      setDepthLevel: (depthLevel) => set({ depthLevel }),
      toggleReducedMotion: () => set((s) => ({ reducedMotionOverride: !s.reducedMotionOverride })),

      setLastVisitedLesson: (moduleId, lessonId) =>
        set({ lastVisitedLesson: { moduleId, lessonId } }),

      markStruggled: (lessonId) =>
        set((s) => ({
          struggledLessons: s.struggledLessons.includes(lessonId)
            ? s.struggledLessons
            : [...s.struggledLessons, lessonId],
        })),

      saveNote: (lessonId, markdown) =>
        set((s) => ({
          notes: { ...s.notes, [lessonId]: markdown },
        })),

      addXp: (amount) =>
        set((s) => {
          const oldLevel = getLevelForXp(s.xp).name;
          const newXp = s.xp + amount;
          const newLevel = getLevelForXp(newXp).name;
          const today = todayStr();
          const newStreak = s.lastActiveDate === today ? s.streak : s.streak + 1;
          return {
            xp: newXp,
            streak: newStreak,
            lastActiveDate: today,
            pendingLevelUp: newLevel !== oldLevel ? newLevel : s.pendingLevelUp,
          };
        }),

      completeLesson: (lessonId, _moduleId, xpReward, recapCard, moduleLessonIds, moduleBadgeId) => {
        const s = get();
        const alreadyDone = Boolean(s.completedLessons[lessonId]);
        const updatedCompleted = { ...s.completedLessons, [lessonId]: true };
        const oldLevel = getLevelForXp(s.xp).name;
        const addedXp = alreadyDone ? 10 : xpReward;
        const newXp = s.xp + addedXp;
        const newLevel = getLevelForXp(newXp).name;

        const newBadges = [...s.unlockedBadges];
        let newlyUnlocked: string | null = s.pendingBadgeModal;

        // First Packet special badge
        if (!newBadges.includes('special-first-packet') && Object.keys(updatedCompleted).length >= 1) {
          newBadges.push('special-first-packet');
          newlyUnlocked = 'special-first-packet';
        }

        // Bit Wizard badge if module 00 done
        if (
          !newBadges.includes('special-bit-wizard') &&
          lessonId.startsWith('m00-') &&
          moduleLessonIds.every((id) => updatedCompleted[id])
        ) {
          newBadges.push('special-bit-wizard');
        }

        // Module completion badge
        if (moduleLessonIds.every((id) => updatedCompleted[id]) && !newBadges.includes(moduleBadgeId)) {
          newBadges.push(moduleBadgeId);
          newlyUnlocked = moduleBadgeId;
        }

        // Auto-save to Revision Deck if not already saved
        const existsInDeck = s.revisionDeck.some((c) => c.lessonId === lessonId);
        const updatedDeck = existsInDeck
          ? s.revisionDeck
          : [
              ...s.revisionDeck,
              {
                ...recapCard,
                easeBox: 1,
                nextReviewAt: Date.now(),
              },
            ];

        const today = todayStr();
        const newStreak = s.lastActiveDate === today ? s.streak : s.streak + 1;

        set({
          completedLessons: updatedCompleted,
          xp: newXp,
          streak: newStreak,
          lastActiveDate: today,
          unlockedBadges: newBadges,
          pendingBadgeModal: newlyUnlocked,
          pendingLevelUp: newLevel !== oldLevel ? newLevel : s.pendingLevelUp,
          revisionDeck: updatedDeck,
        });
      },

      unlockBadge: (badgeId) =>
        set((s) => {
          if (s.unlockedBadges.includes(badgeId)) return s;
          return {
            unlockedBadges: [...s.unlockedBadges, badgeId],
            pendingBadgeModal: badgeId,
          };
        }),

      dismissBadgeModal: () => set({ pendingBadgeModal: null }),
      dismissLevelUp: () => set({ pendingLevelUp: null }),

      reviewRevisionCard: (cardId, knewIt) =>
        set((s) => ({
          revisionDeck: s.revisionDeck.map((card) => {
            if (card.id !== cardId) return card;
            const nextBox = knewIt ? Math.min(3, card.easeBox + 1) : 1;
            const daysOffset = nextBox === 1 ? 0 : nextBox === 2 ? 2 : 5;
            return {
              ...card,
              easeBox: nextBox,
              nextReviewAt: Date.now() + daysOffset * 86400000,
            };
          }),
        })),

      setCapstonePassed: () =>
        set((s) => ({
          capstonePassed: true,
          unlockedBadges: s.unlockedBadges.includes('badge-mod-13')
            ? s.unlockedBadges
            : [...s.unlockedBadges, 'badge-mod-13'],
        })),

      resetProgress: () =>
        set({
          completedLessons: {},
          struggledLessons: [],
          unlockedBadges: [],
          xp: 0,
          streak: 1,
          notes: {},
          revisionDeck: [],
          capstonePassed: false,
          pendingBadgeModal: null,
          pendingLevelUp: null,
        }),
    }),
    {
      name: 'nethack-academy-v1',
    }
  )
);
