import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { differenceInYears, differenceInMonths, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';

export default function TimeCounter({ startDate }) {
  const [timeTogether, setTimeTogether] = useState({
    years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    if (!startDate) return;
    
    const start = new Date(startDate);
    
    const updateTime = () => {
      const now = new Date();
      
      let years = differenceInYears(now, start);
      let dateAfterYears = new Date(start);
      dateAfterYears.setFullYear(start.getFullYear() + years);
      
      let months = differenceInMonths(now, dateAfterYears);
      let dateAfterMonths = new Date(dateAfterYears);
      dateAfterMonths.setMonth(dateAfterYears.getMonth() + months);
      
      let days = differenceInDays(now, dateAfterMonths);
      let dateAfterDays = new Date(dateAfterMonths);
      dateAfterDays.setDate(dateAfterMonths.getDate() + days);
      
      let hours = differenceInHours(now, dateAfterDays);
      let dateAfterHours = new Date(dateAfterDays);
      dateAfterHours.setHours(dateAfterDays.getHours() + hours);
      
      let minutes = differenceInMinutes(now, dateAfterHours);
      let dateAfterMinutes = new Date(dateAfterHours);
      dateAfterMinutes.setMinutes(dateAfterHours.getMinutes() + minutes);
      
      let seconds = differenceInSeconds(now, dateAfterMinutes);

      setTimeTogether({ years, months, days, hours, minutes, seconds });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [startDate]);

  const timeUnits = [
    { label: 'Anos', value: timeTogether.years },
    { label: 'Meses', value: timeTogether.months },
    { label: 'Dias', value: timeTogether.days },
    { label: 'Horas', value: timeTogether.hours },
    { label: 'Minutos', value: timeTogether.minutes },
    { label: 'Segundos', value: timeTogether.seconds }
  ];

  return (
    <section className="py-24 px-6 relative z-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          className="text-2xl md:text-3xl font-serif text-romantic-wine mb-12 italic"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Estamos juntos há...
        </motion.h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              className="glass-panel p-6 flex flex-col items-center justify-center transform hover:-translate-y-1 transition-transform"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <span className="text-4xl md:text-5xl font-serif text-romantic-rose mb-2 font-semibold">
                {unit.value}
              </span>
              <span className="text-sm uppercase tracking-widest text-romantic-wine/70 font-sans">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
