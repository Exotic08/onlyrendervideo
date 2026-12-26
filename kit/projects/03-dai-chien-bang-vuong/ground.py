"""Midnight in the valley. Geometry in metres, with y=0 at the soles.
The V3 compiler inserts this section immediately before the shared shaders.
"""
# Replace the training court's three facades as well as the playing surface.
buf.clear()
shadow.clear()
ref()
r.seed(111)
snow = 'd8e9ff'
blue = '1c2851'
brass = 'dea451'
pine = '106060'
bulbs = ['ff535c', 'ffda58', '65ffc9', 'ffd779', '5ce8ff', 'ff86b2']


def panel(a, b, c, d, col, level=1, kind=0, cast=False):
    quad(a, b, c, d, col, level, kind, 1, 1, cast)


def line_front(a, b, width, col, kind=0, cast=False):
    x,y,z = a
    u,v,w = b
    length = max(.0001, math.hypot(x-u,y-v))
    dx,dy = (v-y)*width/(2*length), (x-u)*width/(2*length)
    panel((x-dx,y-dy,z),(u-dx,v-dy,w),(u+dx,v+dy,w),(x+dx,y+dy,z),col,1,kind,cast)


def disk(x,y,z,rad,col,kind=0,inner=0,count=36):
    # Large circular frames and painted edges
    def p(j,s):
        a = j*2*pi/count
        return (x+s*cos(a), y+s*sin(a), z)
    for j in range(count):
        panel(p(j,inner), p(j,rad), p(j+1,rad), p(j+1,inner), col, 1, kind)


def orb(x,y,z,rad,col):
    panel((x-rad,y-rad,z),(x+rad,y-rad,z),(x+rad,y+rad,z),(x-rad,y+rad,z),col,1,18)


def spire(x,y,z,r0,r1,h,col,kind=0,count=8,cast=True,phase=0):
    def p(j,rad,base):
        a = j*2*pi/count+phase
        return (x+rad*cos(a), base, z+rad*sin(a))
    for j in range(count):
        a = (j+.5)*2*pi/count + phase
        level = .88 + .106*sin(a) - .12*cos(a)
        panel(p(j,r0,y), p(j+1,r0,y), p(j+1,r1,y+h), p(j,r1,y+h), col, level, kind, cast)


def cord(x,X,y,z,dip=.43,count=18,radius=.052,green=False):
    def point(i):
        t = i/count
        return x+t*(X-x),y-dip*4*t*(1-t),z
    for i in range(count):
        a,b,c = point(i)
        line_front((a,b,c),point(i+1),.14 if green else .026,pine if green else blue)
        if green:
            for sign in (-1,1):
                line_front((a,b,z+.02),(a+.14,b+sign*.12,z+.022),.048,'198575')
        line_front((a,b,z+.024),(a,b-.093,z+.024),.012,brass)
        orb(a,b-.093,z+.034,radius,bulbs[i%len(bulbs)])


def evergreen(x,y,z,H,hero=False):
    scale = H/6
    spire(x,y,z,.255*scale,.21*scale,1.6*scale,'593341')
    tiers = [(1,2.06,2.12),(2.1,1.73,1.9),(3.12,1.34,1.57),(4.025,1.03,1.25),(4.85,.695,1.15)]
    for k,(base,rad,h) in enumerate(tiers):
        radius = scale*rad
        thickness = h*scale
        top = y + base*scale
        N = 44 if hero else 16
        def branch(j,amount):
            a = j*2*pi/N+.37*k
            # Scalloped lower bough and snow load, tapering to the trunk.
            zig = (j%2)*.078+.038*cos(6*a)
            R = radius * (1-amount) * (1-zig)
            return (x+R*cos(a),top+thickness*amount+radius*zig*(1-amount),z+R*sin(a))
        def cap(j,thick):
            a = j*2*pi/N+.37*k
            d = .31+.067*cos(3*a+k)
            X,Y,Z = branch(j,d)
            edge = radius * (.046 if thick else .009)
            return X+edge*cos(a),Y+.027*thick*scale,Z+edge*sin(a)
        for j in range(N):
            a = (j+.5)*2*pi/N+.37*k
            light = .84+.19*sin(a)-.11*cos(a)
            panel(branch(j,0),branch(j+1,0),branch(j+1,1),branch(j,1),
                  ['0b5658','09635c','087667','108475','159576'][k],light,0,True)
            panel(cap(j,0),cap(j+1,0),cap(j+1,1),cap(j,1),'92b3d7',light,19,True)
            panel(cap(j,1),cap(j+1,1),branch(j+1,1),branch(j,1),snow,light,19,True)
        if hero:
            # Two different garlands of lights and lacquered ornaments. Move
            # along the actual cone, preserving parallax when the camera orbits.
            def bulb(j):
                a = pi*(j/32-.052)
                d = .156+.063*cos(6*a+k*.026)
                R = radius*(1-d+.053)
                return x+R*cos(a),top+thickness*d,z+R*sin(a)
            for j in range(36):
                a,b,c = bulb(j)
                line_front((a,b,c),bulb(j+1),.023,'ffd665',17)
                if j%4 == 2:
                    line_front((a,b,c),(a,b-.135,c+.064),.012,'ffe081')
                    orb(a,b-.146,c+.078,.095*rad**.36,['ff3b42','ffc533','5be4ff','ff5586'][(k+j//4)%4])
                else:
                    orb(a,b,c+.019,.043,bulbs[(j+3*k)%6])
    if hero:
        for j in range(10):
            a = (j+.5)*pi/10
            w = r.uniform(.31,.56)
            h = r.uniform(.29,.58)
            X,Z = x+1.63*cos(a)-w/2,z+1.54*sin(a)
            block(X,0,Z,w,h,w,['c42856','2479bd','177862','e23c37'][j%4])
            block(X-.021,h*.78,Z+.021,w+.042,h*.22,w+.042,['e63369','2ba5ff','1b997a','ff5850'][j%4])
            block(X+w*.398,0,Z+.035,w*.182,h+.021,w+.079,'ffcc63',17,False)
            for s in (-1,1):
                orb(X+.49*w+s*.054,h+.039,Z-.08,.066,'ffd176')


def lamp(x,z):
    # Brass-edged dark enamel lamp with an oversized polygonal glass lens.
    for y,lo,hi,h,col,kind in [
        (0,.248,.212,.17,blue,0),(.17,.19,.11,.32,'243467',0),
        (.49,.121,.106,.072,brass,17),(.56,.071,.053,1.92,blue,0),
        (2.42,.094,.119,.092,brass,17),(2.512,.124,.29,.13,blue,0),
        (2.642,.202,.268,.55,'ffbf56',14),(3.192,.367,.103,.246,blue,0),
        (3.253,.334,.09,.21,snow,19),(3.463,.056,0,.185,brass,17)]:
        spire(x,y,z,lo,hi,h,col,kind,8)
    for k in range(6):
        a = k*pi/3
        block(x+.201*cos(a)-.016,2.61,z+.201*sin(a),.032,.588,.032,blue)
    orb(x,3.429,z,.074,'ffcc62')


def peak(x,y,z,width,height,far):
    # Irregular, faceted mountain slopes. The snow line breaks differently on
    # the ridges facing the moon and on the shadow sides.
    apex = x+width*r.uniform(-.14,.14), y+height, z
    cols = ['323d78','374672','263463','233461'] if far else ['21325e','1f3061','172450','18264b']
    points = [(x+width*u,y,z+width*v) for u,v in [(-.65,0),(-.19,.09),(.09,.176),(.34,.07),(.62,0)]]
    def blend(a,b,t):
        return tuple(A+(B-A)*t for A,B in zip(a,b))
    for j in range(4):
        a,b = points[j:j+2]
        qa,qb = blend(a,apex,.73), blend(b,apex,.73)
        mid = blend(blend(a,b,.38),apex,.636 if j%2 else .827)
        panel(a,b,apex,apex,cols[j],1,16)
        # Nudge cap along Z to prevent touching triangles at high focal zoom.
        def front(v): return v[0],v[1],v[2]+.095
        c = ['859dd8','88a8e6','5278c4','445da8'][j]
        panel(front(qa),front(mid),front(apex),front(apex),c,.95 if far else .85,16)
        panel(front(mid),front(qb),front(apex),front(apex),c,.95 if far else .85,16)


def backdrop(X):
    # Set-local backdrop. Distances remain inside the V3 65 m far plane.
    for a,b in [((-33,0),(-33,-31)),((-33,-31),(33,-31)),((33,-31),(33,0))]:
        A,B = a
        C,D = b
        panel((X+A,-29,B),(X+C,-29,D),(X+C,35,D),(X+A,35,B),'162050',1,11)
    for i in range(-3,4):
        peak(X+i*9+r.uniform(-1,1),-10,-26+r.uniform(-1,1),14,r.uniform(14.,18.5),True)
    for i in range(-4,5):
        peak(X+i*6.4+r.uniform(-.3,.3),-11,-17+r.uniform(-.7,.7),10,r.uniform(10.7,14.9),False)
    for i in range(-19,20):
        x = X+i*1.18+r.uniform(-.2,.2)
        base = -1.6 if X==0 else -6.
        H = r.uniform(1.7,4.5)
        for j in range(3):
            spire(x,base+j*H*.26,-12.,1.-j*.18,0,H*.52,'132959' if i%2 else '122451',0,6,False)


def window_glow(x,y,z,w,h,lit):
    block(x-w/2-.07,y-.052,z,w+.14,h+.126,.083,'203055',0,False)
    panel((x-w/2,y,z+.017),(x+w/2,y,z+.017),(x+w/2,y+h,z+.017),(x-w/2,y+h,z+.017),
          'ffae53' if lit else '435591',1,14 if lit else 0)
    face(x-.028,y,z+.024,.056,h,'593556' if lit else '20234c',0,1,False)
    face(x-w/2,y+h*.58,z+.024,w,.044,'593556' if lit else '20234c',0,1,False)
    block(x-w/2-.16,y-.12,z+.139,w+.32,.089,.198,'23315c',0,False)
    block(x-w/2-.126,y-.032,z+.144,w+.25,.055,.185,snow,0,False)


def chalet(x,z,j):
    w = 2.31
    H = r.uniform(3.72,4.52)
    tip = H+r.uniform(1.28,2.14)
    col = ['874154','35608a','9b503f','14616f','674683','8c385c'][j%6]
    block(x-w,-.2,z,2*w,H+.2,3.4,col,0,True)
    panel((x-w,H,z),(x+w,H,z),(x,tip,z),(x,tip,z),col,.89)
    block(x-w,1.994,z+.14,2*w,.184,.14,'352b50')
    for s in (-1,1):
        block(x+s*(w-.128)-.064,0,z+.117,.128,H,.12,'342d54')
        # Steep snow-loaded gable roofs, with contrasting beams and icicles.
        A,B = x+s*(w+.22),H-.04
        panel((A,B,z+.396),(x,tip+.136,z+.396),(x,tip+.136,z-3.6),(A,B,z-3.6),snow,.93-.08*s,19,True)
        line_front((A,B,z+.411),(x,tip+.136,z+.411),.24,'29294f')
        line_front((A,B+.112,z+.43),(x,tip+.248,z+.43),.15,snow,19)
        for k in range(12):
            q = k/12
            xx,yy = A+(x-A)*q,B+(tip+.136-B)*q
            if k%3==0:
                panel((xx-.045,yy,z+.401),(xx+.045,yy,z+.401),
                      (xx,yy-r.uniform(.18,.39),z+.401),(xx,yy,z+.401),'94caf0')
            orb(xx,yy,z+.45,.043,bulbs[(j+k)%6])
        window_glow(x+s*1.28,2.5,z+.115,.82,.99,r.random()>.19)
        window_glow(x+s*1.39,.55,z+.115,1.124,1.07,True)
    block(x-.526,0,z+.106,1.052,1.84,.14,'293761')
    window_glow(x,.85,z+.193,.606,.665,True)
    orb(x+.306,.746,z+.19,.042,'ffda79')
    line_front((x,H,z+.035),(x,tip-.082,z+.035),.147,'423155')
    disk(x,H+.437,z+.053,.333,'342a55',0,0,16)
    disk(x,H+.437,z+.063,.231,'ffc956',14,0,16)
    # Striped shop canopy
    for k in range(12):
        a,b = x-w+k*(2*w/12),x-w+(k+1)*(2*w/12)
        c = 'b9194c' if k%2 else 'f5d9a5'
        panel((a,1.856,z+.483),(b,1.856,z+.483),(b,2.197,z+.136),(a,2.197,z+.136),c,1,0,True)
        face(a,1.757,z+.486,b-a,.10,c,0,1,False)
    block(x+1.21,H-.28,z-.556,.45,1.99,.54,'613954')
    block(x+1.12,H+1.6,z-.49,.63,.136,.69,snow,0,False)


def plaza():
    ground(-20,-15,40,30,'9ebbe5',0,12)
    # Subtle inlaid circular snow-crystal plaza, with a quiet central floor.
    for radius,width,col in [(4.43,.082,'76a0cc'),(4.59,.044,'d0e2ff'),(4.88,.066,'87abc9')]:
        for i in range(88):
            def p(j,rad):
                a = j*2*pi/88
                return rad*cos(a),.002,rad*sin(a)
            panel(p(i,radius),p(i+1,radius),p(i+1,radius+width),p(i,radius+width),col,1,12)
    for j in range(-4,5):
        chalet(j*4.97,-9.25-r.random()*.71,j+4)
    for j in range(-5,6):
        x = j*3.41+.2
        if j in (-1,1): continue
        evergreen(x,0,-6.64+r.uniform(-.6,.2),r.uniform(2.08,3.62))
    for j in range(-3,3):
        cord(j*6.1,(j+1)*6.1,4.22,-6.04,.92,22,.064,True)
    for j in range(-3,4):
        block(j*6.1-.043,0,-6.04,.086,4.26,.084,blue)
        spire(j*6.1,4.25,-6.084,.104,0,.288,brass,17,6,False)
    for s in [-1,1]:
        lamp(s*6.1,-3.2)
        lamp(s*10.66,-4.51)
        cord(s*6.1,s*10.66,2.56,-3.43,.68,16,.064,True)
    evergreen(3.4,0,-3.5,6,True)


def palace(x,z):
    # Distant ice citadel rising from a slab of glacial rock.
    spire(x,-9,z,6.,3.69,8.5,'2f4b82',15,12,False)
    for j in (-3,-2,-1,0,1,2,3):
        X = x+j*1.09
        Z = z+abs(j)*.39
        h = [4.55,2.87,3.53,1.85][abs(j)]
        w = .86 if j==0 else .565
        spire(X,-.53,Z,w,w*.84,h,'3183b9',15,8,False)
        spire(X,h-.6,Z,w*1.07,w*1.09,.18,'abf7ff',15,8,False)
        spire(X,h-.42,Z,w*1.13,0,w*3.82,'53c4e2',15,8,False)
        orb(X,h-.42+w*3.82,Z,.071,'fff7cc')
        for yy in [.37,.81,1.25,1.69,2.13,2.57,3.01]:
            if yy>h-.89:break
            for u in (-.184,.184):
                face(X+u-.051,yy,Z+w+.011,.102,.272,'8ffaff',14,1,False)


def bridge():
    X = 40
    # A continuous top for foot plants, rim and icicles below the walking line.
    ground(X-18,-2.5,36,4.5,'4f95c4',0,13)
    block(X-18,-.79,2,36,.786,4.5,'246daa',15)
    for k in range(-12,13):
        a = X+k*1.55
        spire(a,-.88,2,.024,.135,.827,'70cdef',15,5,False)
        block(a-.088,0,-2.295,.176,.679,.198,'4465a4',15,False)
        spire(a,.684,-2.384,.142,.17,.123,'c7f7ff',15,6,False)
        if k%3==0:
            spire(a,.805,-2.384,.134,0,.432,'6bcfff',15,5,False)
            orb(a,.924,-2.243,.079,'9bffff')
        if k<12:
            block(a,.612,-2.31,1.55,.101,.156,'77c8ec',15,False)
            block(a,.713,-2.321,1.55,.046,.135,snow,0,False)
    ground(X-24,-25,48,44,'345998',-8,0)
    for i in range(-15,16):
        x = X+1.66*i
        h = r.uniform(2.6,7.)
        spire(x,-8,-6-r.uniform(0,2),r.uniform(1.,2.),.035,h,'3681ba',15,6,False)
    palace(X,-11.6)
    for s in [-1,1]:
        for i in range(8):
            spire(X+s*(5.6+i*1.36),-4.15,-8.89+r.uniform(-1,1),1.32,.056,r.uniform(4.9,8.7),'487cc1',15,5,False)


def belfry():
    X = 80
    ground(X-18,-4.6,36,22,'8ca9d5',0,12)
    block(X-17,-1.65,-3.98,34,2.33,.58,'243767',0)
    block(X-17,.59,-3.88,34,.138,.79,'525e8d')
    block(X-17,.726,-3.86,34,.084,.82,snow)
    for j in range(-8,9):
        if abs(j)<=1:continue
        a = X+j*1.88
        block(a-.204,0,-3.76,.408,1.08,.542,'344173')
        block(a-.248,1.08,-3.697,.496,.117,.64,snow)
        if j%2==0:
            spire(a,1.21,-3.89,.137,.182,.372,'ffb74c',14,6,False)
            spire(a,1.58,-3.89,.235,0,.262,blue,0,6,False)
    for s in (-1,1):
        for j in range(12):
            x = X+s*(3.57+j*1.72)
            y = r.uniform(-1.97,.99)
            z = -8.36-r.uniform(.21,3.)
            block(x-.724,-5,z,1.448,y+5,1.79,'223660',0,False)
            spire(x,y,z-.9,1.22,0,r.uniform(1.14,2.71),'5084ba',0,4,False,pi/4)
            for k in (-1,0,1):
                face(x+.348*k-.082,y-.63,z+.054,.164,.329,'ffb565',14,1,False)
    # The JS clock is projected onto the exact front plane of the dial.
    z = -3.5
    block(X-2.21,0,z-.176,4.42,7.24,4.78,'3a315a')
    for j in range(18):
        face(X-2.18,.24+j*.38,z-.162,4.36,.019,'544468',0,1,False)
    for s in (-1,1):
        a = X+s*2.18
        block(a-.239,0,z-.046,.478,7.072,.446,'1c2850')
        block(a-.052,0,z-.016,.104,7.15,.216,'d99d45',17)
        for y in (.23,1.916,6.386):
            block(a-.294,y,z+.063,.588,.155,.598,brass,17)
        spire(a,6.93,z-.251,.43,0,1.419,'478dbc',15,6,False)
        for j in range(2):
            window_glow(X+s*(.433+1.021*j),.32,z-.093,.487,1.298,True)
    for w,h,y,col in [(5.24,.22,1.806,blue),(5.43,.064,2.023,brass),(5.1,.096,2.085,snow),
                      (5.23,.261,6.67,blue),(5.38,.087,6.93,brass),(5.46,.119,7.019,snow)]:
        block(X-w/2,y,z+.029,w,h,.719,col)
    spire(X,7.17,z-2.58,3.85,.85,3.275,'243784',17,4,False,pi/4)
    spire(X,10.43,z-2.58,.558,0,1.985,'ead796',17,8,False)
    disk(X,4.4,z-.122,2.14,'121c43',0,0,64)
    disk(X,4.4,z-.099,2.106,brass,17,1.984,64)
    disk(X,4.4,z-.063,1.884,'ffe2a0',17,1.801,64)
    disk(X,4.4,z,1.8,'213266',0,0,64)
    for j in range(48):
        a = j*2*pi/48
        orb(X+1.93*cos(a),4.4+1.93*sin(a),z+.041,.053 if j%4==0 else .025,'ffcb65')
    for s in (-1,1):
        cord(X+s*2.508,X+s*9.51,2.627,z-.266,.98,24,.078,True)
        block(X+s*9.51-.061,.683,z-.302,.122,1.992,.145,blue)
        spire(X+s*9.51,2.67,z-.352,.146,0,.327,brass,17,6,False)


for center,build_set in [(0,plaza),(40,bridge),(80,belfry)]:
    first = len(buf)
    build_set()
    backdrop(center)
    sets[center] = (first,len(buf)-first)
n = len(buf)
