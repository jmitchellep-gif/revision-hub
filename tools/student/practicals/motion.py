"""Practical: the motion of everyday objects (1.5)."""
from shared import *
svg=frame('pr-mot')
def bounce():
    # a ball dropped beside an upright metre ruler; it bounces to a lower height
    s=box(60,14,30,186,'#FCEFDB',2)+''.join(line(90,200-i*18.6,90-(14 if i%5==0 else 8),200-i*18.6,INK,1.5) for i in range(1,10))
    s+=line(30,200,400,200,INK,2.6)+path('M90 200V184H106V200',w=1.6)
    ball=lambda x,y,f='#F0E442':f'<circle cx="{x}" cy="{y}" r="13" fill="{f}" stroke="{INK}" stroke-width="2"/>'
    s+=ball(150,40)+ball(250,104)+curve([(150,58),(150,186)],SOFT,1.8,'stroke-dasharray="6 5"')+curve([(152+i*4.9,186-68*(1-((20-i)/20)**2)) for i in range(18)],SOFT,1.8,'stroke-dasharray="6 5"')
    return s+both(186,54,186,198)+t(194,84,'drop height')+both(290,118,290,198)+t(300,152,'bounce')+t(300,180,'height')+t(75,222,'ruler','middle')
def graph():
    ox,oy=70,190; f=lambda u:(ox+u*230,oy-150*u**.5)
    s=axes(ox,oy,260,176,'height of ramp','average speed')+curve([f(i/60) for i in range(61)])
    return s+''.join(cross(*f(u)) for u in(.2,.4,.6,.8,1))
P=dict(id='motion',spec='1.5',star='S2',t=1,name='Motion of everyday objects',title='Investigating motion',formula='average speed = distance ÷ time',skills=['K13','K14','K8'],
 methods=[
  dict(name='Toy car on a ramp',svg=notes('forces','ramp',0,10,420,196),
   steps=['Mark a start and a finish. Measure the <b>distance</b> between them with a metre ruler.','Measure the height of the ramp. Release the car from the top. Don’t push it.','<b>Time</b> it from start to finish with a stopwatch.','Repeat, and find the mean time.','Change the height of the ramp, and repeat.'],
   vars=['height of the ramp','average speed','same car, surface and distance'],
   also='With a light gate: divide the length of the card on the car by the time the beam is blocked.'),
  dict(name='Bouncing ball',svg=svg('bounce',230,'A ball is dropped next to an upright ruler. It bounces to a height lower than the height it was dropped from.',bounce(),x=20,w=390),
   steps=['Clamp a ruler vertically. Check it with a set square.','Hold the ball at a measured height. Let go without pushing.','<b>Film</b> the bounce. Read its height from the video.','Repeat, and find the mean height.','Change the type of ball, and repeat.'],
   vars=['type of ball','height of the bounce','same drop height and surface'])],
 results=dict(svg=svg('graph',232,'A graph of average speed against the height of the ramp. The line curves, getting less steep.',graph(),x=30,w=320),
  reads=[['Curve of best fit:','one smooth line, not dot to dot.'],['Line graph','for numbers, such as height.'],['Bar chart','for categories, such as type of ball.']]),
 better=[['Large distance:','reaction time matters less.'],['At least five heights:','the shape of the graph is clearer.']],
 mistakes=[
  m('Control variable: “same launcher”.','Name what must not change: the <b>launch speed</b> or the <b>angle</b>.','IG-PH-1P-2206-Q11a'),
  m('“Use light gates”, and nothing more.','Say how the readings give the <b>speed</b>.','IG-PH-1P-1906-R-Q7a'),
  m('Range of a ball: “measure where it lands”, and nothing more.','Say how you see where it lands: <b>film it</b>, or land it in sand. Measure with a ruler.','IG-PH-1P-2206-Q11a'),
  m('A line graph “is easier to read”.','<b>Both variables are continuous</b>.','IG-PH-1P-2206-Q11biii'),
  m('Swap the independent and dependent variables.','<b>Independent</b>: you change it. <b>Dependent</b>: you measure it.','IG-PH-1P-2306-Q10a')],
 questions={'2P-2506-R-Q5':'Which ball bounces highest?','1P-2306-Q10':'Ball rolling down a slope','1P-2206-Q11':'Range of a launched ball','1P-1906-R-Q7':'Surface of a ramp and speed'})
