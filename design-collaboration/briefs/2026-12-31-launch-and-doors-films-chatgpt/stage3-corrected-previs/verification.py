"""Quantitative geometry samples and visual aperture motion, independent of encoded contacts."""
import animate as a
import json
from math import *
import numpy as np
from pathlib import Path
def samples():
  orbit=[]
  for t in [0,1,2,3,4,5,6,7,7.5,8,10,12]:
    R=exp(float(np.interp(t,[0,2,4,6,7.5,10,12],np.log([4600,1600,560,260,178,172,171])))); rr=R*a.lerp(1.030,1.043,a.smooth(t/7.5))
    e=.92*(1-a.smooth(t/8.3))
    hit=e>(rr-R)/(rr+R)
    angle=degrees(acos(np.clip((1-rr*(1-e)/R)/e,-1,1))) if hit else None
    orbit.append(dict(local_seconds=t,earth_screen_radius_px=round(R,2),orbit_radius_ratio=round(rr/R,5),eccentricity=round(e,5),impact_degrees_clockwise=round(angle,3) if hit else None,closed_orbit=not hit))
  doors=[]
  for t in [3,3.5,4,4.5,5,5.5,6,6.5,7,7.5,7.95,8]:
    v=t-3; q=a.smooth((v-.6)/4.4);u=a.smooth(v/.6)
    if t>=8:openfrac=1
    else:
      img=a.panel_layer(q,u); alpha=np.asarray(img.getchannel("A")) 
      # Central horizontal strip: proportion of width unobscured by door geometry.
      openfrac=(alpha[alpha.shape[0]//2-2:alpha.shape[0]//2+3,:] <128).mean()
    doors.append(dict(film_seconds=t,open_center_fraction=round(float(openfrac),4)))
  r=29;za=.79;a0=-1.55;a1=.74;ta=4.6;tb=6.5;w=(a1-a0)/(tb-ta);jR=a.radii[4]*za
  def jv(t):
    jangle=-.25+.17*t
    return jR*.17*np.array([-sin(jangle),cos(jangle)])
  def av(t):
    ang=a.lerp(a0,a1,(t-ta)/(tb-ta));return jv(t)+r*w*np.array([-sin(ang),cos(ang)])
  before=av(ta);after=av(tb)
  jupiter=dict(relative_arc_radius_px=r,relative_angular_travel_degrees=round(degrees(a1-a0),2),
    initial_tangent_speed_px_per_s=round(float(np.linalg.norm(before)),3),outgoing_tangent_speed_px_per_s=round(float(np.linalg.norm(after)),3),
    incoming_velocity_projection_along_jupiter_motion_px_per_s=round(float(np.dot(before,jv(ta)/np.linalg.norm(jv(ta)))),3),
    outgoing_velocity_projection_along_jupiter_motion_px_per_s=round(float(np.dot(after,jv(tb)/np.linalg.norm(jv(tb)))),3),
    description="Moving-frame circular arc approximates a continuous gravity-assist bend. Hermite-to-arc joins match velocity; not a physical mission integration.")
  assert all(x['impact_degrees_clockwise']<y['impact_degrees_clockwise'] for x,y in zip([v for v in orbit if not v['closed_orbit']],[v for v in orbit if not v['closed_orbit']][1:]))
  assert jupiter['outgoing_tangent_speed_px_per_s']>jupiter['initial_tangent_speed_px_per_s']
  return dict(orbit=orbit,doors=doors,jupiter=jupiter)
if __name__=='__main__':
  output=samples()
  print(json.dumps(output,indent=2));(Path(__file__).parent/'correction-checks.json').write_text(json.dumps(output,indent=2)+'\n')
