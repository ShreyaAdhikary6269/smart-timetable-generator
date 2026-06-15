// AI-powered scheduling algorithm
export const generateOptimalSchedule = (subjects, workingDays, startTime, endTime, breakDuration) => {
  const schedule = {}
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].slice(0, workingDays)
  
  // Initialize schedule
  dayNames.forEach(day => {
    schedule[day] = []
  })

  // Calculate total available minutes
  const [startHour, startMin] = startTime.split(':').map(Number)
  const [endHour, endMin] = endTime.split(':').map(Number)
  const startTotalMin = startHour * 60 + startMin
  const endTotalMin = endHour * 60 + endMin
  const totalAvailableMin = (endTotalMin - startTotalMin - breakDuration) * workingDays

  // Sort subjects by weekly hours (descending) - difficult subjects first
  const sortedSubjects = [...subjects].sort((a, b) => b.weeklyHours - a.weeklyHours)

  // Create time slots
  const timeSlots = createTimeSlots(startTime, endTime, breakDuration, workingDays)
  
  // Distribute subjects across time slots
  let slotIndex = 0
  sortedSubjects.forEach(subject => {
    const classesPerDay = subject.weeklyHours / (subject.duration || 1)
    const classesPerWeek = subject.weeklyHours
    
    for (let i = 0; i < classesPerWeek; i++) {
      if (slotIndex < timeSlots.length) {
        const slot = timeSlots[slotIndex]
        const dayIndex = Math.floor(slotIndex / Math.ceil(timeSlots.length / workingDays))
        
        schedule[dayNames[dayIndex]].push({
          subject: subject.name,
          time: slot,
          color: subject.color,
          teacher: subject.teacher || 'TBA'
        })
        
        slotIndex++
      }
    }
  })

  // Spread classes evenly
  return balanceSchedule(schedule, dayNames)
}

const createTimeSlots = (startTime, endTime, breakDuration, workingDays) => {
  const slots = []
  const [startHour, startMin] = startTime.split(':').map(Number)
  const [endHour, endMin] = endTime.split(':').map(Number)
  
  let currentHour = startHour
  let currentMin = startMin
  
  while (currentHour < endHour || (currentHour === endHour && currentMin < endMin)) {
    slots.push(`${String(currentHour).padStart(2, '0')}:${String(currentMin).padStart(2, '0')}`)
    
    currentMin += 60 // 1 hour classes
    if (currentMin >= 60) {
      currentHour += Math.floor(currentMin / 60)
      currentMin = currentMin % 60
    }
    
    // Add break
    if (currentHour === Math.floor(12) && currentMin === 0) {
      currentMin += breakDuration
      if (currentMin >= 60) {
        currentHour += Math.floor(currentMin / 60)
        currentMin = currentMin % 60
      }
    }
  }
  
  return slots
}

const balanceSchedule = (schedule, dayNames) => {
  // Redistribute classes to balance across days
  const balanced = {}
  dayNames.forEach(day => {
    balanced[day] = []
  })

  const allClasses = []
  Object.values(schedule).forEach(classes => {
    allClasses.push(...classes)
  })

  // Sort and distribute
  let dayIndex = 0
  allClasses.forEach((cls, index) => {
    balanced[dayNames[dayIndex % dayNames.length]].push(cls)
    dayIndex++
  })

  return balanced
}

// Check for conflicts
export const checkConflicts = (schedule, teachers) => {
  const conflicts = []
  const teacherSchedule = {}

  Object.entries(schedule).forEach(([day, classes]) => {
    classes.forEach(cls => {
      if (!teacherSchedule[cls.teacher]) {
        teacherSchedule[cls.teacher] = []
      }
      teacherSchedule[cls.teacher].push({ day, time: cls.time })
    })
  })

  // Check for duplicate times
  Object.entries(teacherSchedule).forEach(([teacher, slots]) => {
    for (let i = 0; i < slots.length; i++) {
      for (let j = i + 1; j < slots.length; j++) {
        if (slots[i].day === slots[j].day && slots[i].time === slots[j].time) {
          conflicts.push({
            type: 'teacher_conflict',
            teacher,
            time: slots[i].time,
            day: slots[i].day
          })
        }
      }
    }
  })

  return conflicts
}
