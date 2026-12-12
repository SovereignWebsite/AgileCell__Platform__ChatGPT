// Health Check schema v1 at 56d10eb. The demo has no import or persistence endpoint.
(function (root) {
'use strict';
const fields = [
  {"id": "sleep_hours", "text": "On a usual night, how many hours do you sleep?", "section": "Sleep", "unit": "hours", "type": "number", "min": 0, "max": 16, "step": 0.5, "confidential": false},
  {"id": "sleep_quality", "text": "How would you rate your sleep quality?", "section": "Sleep", "unit": "1 to 5", "type": "scale", "min": 1, "max": 5, "step": 1, "confidential": false},
  {"id": "wake_rested", "text": "Do you usually wake feeling rested?", "section": "Sleep", "unit": "", "type": "boolean", "confidential": false},
  {"id": "exercise_days", "text": "On how many days a week do you exercise for 30 minutes or more?", "section": "Activity", "unit": "days a week", "type": "number", "min": 0, "max": 7, "step": 1, "confidential": false},
  {"id": "steps_estimate", "text": "Roughly how many steps do you walk on a usual day?", "section": "Activity", "unit": "steps a day", "type": "number", "min": 0, "max": 40000, "step": 500, "confidential": false},
  {"id": "sitting_hours", "text": "How many hours a day do you spend sitting?", "section": "Activity", "unit": "hours a day", "type": "number", "min": 0, "max": 20, "step": 0.5, "confidential": false},
  {"id": "fruit_veg_portions", "text": "How many portions of fruit and vegetables do you eat on a usual day?", "section": "Food and drink", "unit": "portions a day", "type": "number", "min": 0, "max": 15, "step": 1, "confidential": false},
  {"id": "water_glasses", "text": "How many glasses of water do you drink on a usual day?", "section": "Food and drink", "unit": "glasses a day", "type": "number", "min": 0, "max": 20, "step": 1, "confidential": false},
  {"id": "caffeine_drinks", "text": "How many caffeinated drinks do you have on a usual day?", "section": "Food and drink", "unit": "drinks a day", "type": "number", "min": 0, "max": 15, "step": 1, "confidential": false},
  {"id": "meal_pattern", "text": "How regular are your mealtimes?", "section": "Food and drink", "unit": "", "options": [{"value": "regular", "label": "Mostly regular"}, {"value": "mixed", "label": "Sometimes regular"}, {"value": "irregular", "label": "Mostly irregular"}], "type": "choice", "confidential": false},
  {"id": "alcohol_units", "text": "How many units of alcohol do you drink in a usual week?", "section": "Habits", "unit": "units a week", "type": "number", "min": 0, "max": 100, "step": 1, "confidential": true},
  {"id": "smoking", "text": "Do you currently smoke or vape?", "section": "Habits", "unit": "", "type": "boolean", "confidential": true},
  {"id": "screen_time_hours", "text": "Outside work, how many hours a day do you spend on screens?", "section": "Habits", "unit": "hours a day", "type": "number", "min": 0, "max": 20, "step": 0.5, "confidential": false},
  {"id": "stress", "text": "Over the last two weeks, how stressed have you felt?", "section": "Wellbeing", "unit": "1 to 5", "type": "scale", "min": 1, "max": 5, "step": 1, "confidential": true},
  {"id": "mood", "text": "Over the last two weeks, how would you rate your mood?", "section": "Wellbeing", "unit": "1 to 5", "type": "scale", "min": 1, "max": 5, "step": 1, "confidential": true},
  {"id": "energy", "text": "How would you rate your energy on a usual day?", "section": "Wellbeing", "unit": "1 to 5", "type": "scale", "min": 1, "max": 5, "step": 1, "confidential": false},
  {"id": "social_contact", "text": "How often do you talk with friends or family?", "section": "Wellbeing", "unit": "", "options": [{"value": "most_days", "label": "Most days"}, {"value": "weekly", "label": "A few times a week"}, {"value": "rarely", "label": "Rarely"}], "type": "choice", "confidential": false},
  {"id": "outdoor_minutes", "text": "How many minutes a day do you spend outdoors?", "section": "Wellbeing", "unit": "minutes a day", "type": "number", "min": 0, "max": 600, "step": 5, "confidential": false}];
const visits = [
  {
    "synthetic": true,
    "date": "2026-11-02",
    "answers": {
      "sleep_hours": 6,
      "sleep_quality": 2,
      "wake_rested": false,
      "exercise_days": 2,
      "steps_estimate": 4000,
      "sitting_hours": 9,
      "fruit_veg_portions": 3,
      "water_glasses": 5,
      "caffeine_drinks": 3,
      "meal_pattern": "mixed",
      "alcohol_units": 2,
      "smoking": false,
      "screen_time_hours": 4,
      "stress": 3,
      "mood": 3,
      "energy": 2,
      "social_contact": "weekly",
      "outdoor_minutes": 20
    }
  },
  {
    "synthetic": true,
    "date": "2026-11-09",
    "answers": {
      "sleep_hours": 6.5,
      "sleep_quality": 3,
      "wake_rested": true,
      "exercise_days": 3,
      "steps_estimate": 5500,
      "sitting_hours": 7.5,
      "fruit_veg_portions": 4,
      "water_glasses": 6,
      "caffeine_drinks": 2,
      "meal_pattern": "regular",
      "alcohol_units": 1,
      "smoking": false,
      "screen_time_hours": 3,
      "stress": 2,
      "mood": 4,
      "energy": 3,
      "social_contact": "weekly",
      "outdoor_minutes": 35
    }
  },
  {
    "synthetic": true,
    "date": "2026-11-16",
    "answers": {
      "sleep_hours": 7.5,
      "sleep_quality": 4,
      "wake_rested": true,
      "exercise_days": 4,
      "steps_estimate": 7500,
      "sitting_hours": 6.5,
      "fruit_veg_portions": 4,
      "water_glasses": 8,
      "caffeine_drinks": 1,
      "meal_pattern": "regular",
      "alcohol_units": 1,
      "smoking": false,
      "screen_time_hours": 3.5,
      "stress": 2,
      "mood": 4,
      "energy": 4,
      "social_contact": "most_days",
      "outdoor_minutes": 50
    }
  }
];
const sections = [...new Set(fields.map(q=>q.section))];
function project(visit,selected=[]) {
  if (visit?.synthetic!==true || !Array.isArray(selected)) throw Error('Synthetic fixture required');
  const nodes=sections.map(id=>({id,kind:'section'})),edges=[];
  for (const q of fields) {
    if (!selected.includes(q.id)) continue;
    const v=visit.answers?.[q.id];
    if (v===undefined) continue;
    const ok=q.type==='boolean' ? typeof v==='boolean' :
      q.type==='choice' ? q.options.some(o=>o.value===v) :
      Number.isFinite(v) && q.min<=v && v<=q.max && Number.isInteger((v-q.min)/q.step);
    if (!ok) throw Error('Invalid synthetic answer for '+q.id);
    nodes.push({id:q.id,kind:'answer',value:v});
    edges.push({from:q.section,to:q.id});
  }
  return {nodes,edges};
}
root.DigitalMe={fields,sections,visits,project};
})(globalThis);
