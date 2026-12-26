"""Practical: the speed of sound in air (3.25P)."""
from shared import *
svg=frame('pr-snd')
waves=lambda x,y,k=1:''.join(path(f'M{x+k*i*11} {y-9-i*5}q{k*(7+i)} {9+i*5} 0 {18+i*10}',s=BE,w=2.4) for i in range(3))
def far():
    s=line(10,120,330,120,INK,2.4)+person(44,120)+person(296,120,'#F3C38A')
    s+=box(62,76,8,22,'#EBCF9F',1)+box(73,76,8,22,'#EBCF9F',1)+waves(94,87)
    s+=f'<circle cx="270" cy="84" r="10" fill="#fff" stroke="{INK}" stroke-width="2"/>'+line(270,84,274,78,INK,2)+line(270,74,270,69,INK,3)
    return s+both(44,140,296,140)+t(170,164,'at least 100 m','middle',z=18)+t(66,36,'hits blocks','middle',z=18)+t(274,36,'times','middle',z=18)
def echo():
    s=line(10,120,316,120,INK,2.4)+person(44,120)+path('M300 14H322V120H300Z',GREY)
    s+=box(62,76,8,22,'#EBCF9F',1)+box(73,76,8,22,'#EBCF9F',1)+carrow(96,76,292,76,BE)+carrow(292,98,96,98,BE)
    return s+both(44,140,298,140)+t(170,164,'at least 50 m','middle',z=18)+t(190,64,'sound','middle',z=18)+t(290,34,'wall','end',z=18)
def mics():
    mic=lambda x:box(x-7,44,14,26,'#A9CBE8',7)+line(x,70,x,142,INK,2)
    s=path('M12 50H24L42 36V82L24 68H12Z',WARM)+waves(50,59)+mic(104)+mic(300)+line(104,142,152,142,INK,2)+line(252,142,300,142,INK,2)+box(152,126,100,32)+t(202,149,'timer','middle',z=18)
    return s+both(106,96,298,96)+t(202,88,'at least 1 m','middle',z=18)+t(108,32,'mic 1','middle',z=18)+t(300,32,'mic 2','middle',z=18)
P=dict(id='speed-of-sound',spec='3.25P',star='S73',t=3,name='Speed of sound in air',title='Speed of sound in air',skills=['K13','K14'],
 methods=[
  dict(name='See it, then hear it',svg=svg('far',172,'Two students stand at least 100 metres apart. One hits two blocks together. The other has a stopwatch.',far()),
   steps=['Stand far apart. Measure the distance with a <b>trundle wheel</b>.','One student hits two blocks together.','<b>Start</b> the stopwatch when you <b>see</b> the hit. <b>Stop</b> when you <b>hear</b> it.','Repeat, and find the mean time.'],
   eq='speed = distance ÷ time'),
  dict(name='Echo from a wall',svg=svg('echo',172,'A student stands at least 50 metres from a wall. The sound travels to the wall and back.',echo()),
   steps=['Measure the distance to a large wall with a <b>tape measure</b>.','Hit two blocks together again and again, each time you hear the <b>echo</b>.','Time 20 gaps between hits with a <b>stopwatch</b>, then divide by 20.','Repeat, and find the mean time.'],
   eq='speed = 2 × distance ÷ time'),
  dict(name='Two microphones',svg=svg('mics',172,'A loudspeaker in line with two microphones at least 1 metre apart, both connected to a timer.',mics()),
   steps=['Put two microphones in line with the sound. Measure the distance between them with a <b>metre ruler</b>.','Connect them to a <b>timer</b> or datalogger.','Make a short, loud sound. The timer starts at mic 1 and stops at mic 2.','Repeat, and find the mean time.'],
   eq='speed = distance ÷ time')],
 results=dict(intro='Two students stand 200 m apart, and time the sound four times.',head='Time (s)',values=['0.60','0.58','0.79','0.59'],odd=2,oddWord='anomalous',
  lines=[['mean time','(0.60 + 0.58 + 0.59) ÷ 3'],['','0.59 s'],['speed','distance ÷ time'],['','200 ÷ 0.59'],['','<b>340 m/s</b>']]),
 better=[['Large distance:','the time is longer, so reaction time matters less.'],['Microphones:','there is no reaction time.'],['Still, quiet day:','wind changes the speed, and noise hides the sound.']],
 mistakes=[
  m('“Human error”.','<b>Reaction time</b>: the time is too short to measure by hand.','IG-PH-2P-2406-R-Q7a'),
  m('Stand 10 m apart with a stopwatch.','Stand <b>at least 100 m</b> apart.','IG-PH-2P-1906-Q3a'),
  m('Echo: use the distance to the wall.','<b>Double it</b>: the sound goes there and back.','IG-PH-2P-2406-R-Q7biv'),
  m('Write a mean time of 0.866 s.','<b>0.87 s</b>: the same decimal places as the readings.','IG-PH-2P-2201-R-Q3bi'),
  m('Any straight line shows direct proportion.','Only if it goes <b>through the origin</b>.','IG-PH-2P-2011-R-Q4bvi')],
 questions={'2P-2411-Q8':'Echo from a wall: evaluate and improve','2P-2406-R-Q7':'Echo from a wall: timing 20 gaps','2P-2206-R-Q2':'Describe an investigation','2P-2201-R-Q3':'Wooden blocks in an open space','2P-2106-Q2':'Reflected sound: mean time and speed',
  '2P-2101-R-Q4':'What is wrong with this method?','2P-2011-R-Q4':'Microphones, and air temperature','2P-1906-Q3':'Describe an experiment'})
