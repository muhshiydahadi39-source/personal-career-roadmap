import { useEffect, useMemo } from 'react';
import {
  STORAGE_KEYS,
  defaultProfile,
  defaultRoadmapStages,
  defaultGoals,
  defaultCourses,
} from './data/initialData';
import { useLocalStorage } from './hooks/useLocalStorage';
import SpaceBackground from './components/SpaceBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import RoadmapSection from './components/RoadmapSection';
import GoalsSection from './components/GoalsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [profile, setProfile] = useLocalStorage(STORAGE_KEYS.PROFILE, defaultProfile);
  const [stages, setStages] = useLocalStorage(STORAGE_KEYS.STAGES, defaultRoadmapStages);
  const [goals, setGoals] = useLocalStorage(STORAGE_KEYS.GOALS, defaultGoals);
  const [courses, setCourses] = useLocalStorage(STORAGE_KEYS.COURSES, defaultCourses);

  useEffect(() => {
    if (profile?.fullName === 'Raka Pratama') {
      setProfile((prev) => ({ ...prev, fullName: 'Muh Muhshiy Dahadi' }));
    }
  }, [profile?.fullName, setProfile]);

  const stats = useMemo(() => {
    const totalStages = stages.length;
    const completedStages = stages.filter((s) => s.status === 'Completed').length;

    const allChecklist = stages.flatMap((s) => s.checklist || []);
    const totalChecklistItems = allChecklist.length;
    const completedChecklistItems = allChecklist.filter((c) => c.completed).length;

    const overallProgress =
      totalChecklistItems > 0
        ? Math.round((completedChecklistItems / totalChecklistItems) * 100)
        : totalStages > 0
          ? Math.round((completedStages / totalStages) * 100)
          : 0;

    const allSkills = stages.flatMap((s) => s.skills || []);
    const totalSkills = allSkills.length;
    const totalSkillsLearned = allSkills.filter((sk) => sk.learned).length;

    const totalGoals = goals.length;
    const completedGoals = goals.filter((g) => g.completed).length;

    const totalCoursesCompleted = courses.filter((c) => c.completed).length;

    const inProgressIdx = stages.findIndex((s) => s.status === 'In Progress');
    const firstPendingIdx = stages.findIndex((s) => s.status !== 'Completed');
    const activeIdx =
      inProgressIdx !== -1
        ? inProgressIdx
        : firstPendingIdx !== -1
          ? firstPendingIdx
          : Math.max(0, stages.length - 1);

    const currentStageNumber = String(activeIdx + 1).padStart(2, '0');

    return {
      totalStages,
      completedStages,
      totalChecklistItems,
      completedChecklistItems,
      overallProgress,
      totalSkills,
      totalSkillsLearned,
      totalGoals,
      completedGoals,
      totalCoursesCompleted,
      currentStageNumber,
    };
  }, [stages, goals, courses]);

  const handleUpdateContact = (nextContact) => {
    setProfile((prev) => ({ ...prev, contact: nextContact }));
  };

  const handleResetAllData = () => {
    setProfile(defaultProfile);
    setStages(defaultRoadmapStages);
    setGoals(defaultGoals);
    setCourses(defaultCourses);
  };

  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-100">
      <SpaceBackground />
      <Navbar />

      <main className="relative z-10">
        <HeroSection profile={profile} stats={stats} />
        <AboutSection profile={profile} onUpdateProfile={setProfile} />
        <RoadmapSection stages={stages} onUpdateStages={setStages} />
        <GoalsSection goals={goals} onUpdateGoals={setGoals} />
        <AchievementsSection
          stats={stats}
          stages={stages}
          courses={courses}
          onUpdateCourses={setCourses}
        />
        <ContactSection
          profile={profile}
          onUpdateContact={handleUpdateContact}
          onResetAllData={handleResetAllData}
        />
      </main>
    </div>
  );
}
