467cec:push   ebp
467ced:mov    ebp,esp
467cef:add    esp,0xfffffe20
467cf5:push   ebx
467cf6:push   esi
467cf7:push   edi
467cf8:xor    eax,eax
467cfa:mov    DWORD PTR [ebp-0x1e0],eax
467d00:mov    DWORD PTR [ebp-0x1dc],eax
467d06:mov    DWORD PTR [ebp-0x1d8],eax
467d0c:xor    eax,eax
467d0e:push   ebp
467d0f:push   0x4682fb
467d14:push   DWORD PTR fs:[eax]
467d17:mov    DWORD PTR fs:[eax],esp
467d1a:mov    BYTE PTR [ebp-0x4],0x1
467d1e:mov    bl,0xf
467d20:mov    esi,0x46bc44
467d25:mov    dl,0x1e
467d27:mov    eax,esi
467d29:mov    BYTE PTR [eax],0x0
467d2c:inc    eax
467d2d:dec    dl
467d2f:jne    0x467d29
467d31:add    esi,0x1e
467d34:dec    bl
467d36:jne    0x467d25
467d38:mov    edx,DWORD PTR ds:0x46be4c
467d3e:lea    eax,[ebp-0x1d4]
467d44:call   0x402c88
467d49:mov    BYTE PTR [ebp-0x1],0x0
467d4d:mov    BYTE PTR [ebp-0x2],0x0
467d51:mov    BYTE PTR [ebp-0x3],0x0
467d55:xor    ecx,ecx
467d57:push   ebp
467d58:push   0x4682a0
467d5d:push   DWORD PTR fs:[ecx]
467d60:mov    DWORD PTR fs:[ecx],esp
467d63:lea    eax,[ebp-0x1d4]
467d69:call   0x402a18
467d6e:call   0x40287c
467d73:jmp    0x46826e
467d78:lea    eax,[ebp-0x1d4]
467d7e:call   0x402f88
467d83:call   0x40287c
467d88:and    eax,0xff
467d8d:add    eax,0xffffff9f
467d90:cmp    eax,0x19
467d93:ja     0x46825e
467d99:mov    al,BYTE PTR [eax+0x467da6]
467d9f:jmp    DWORD PTR [eax*4+0x467dc0]
467da6:pop    es
467da7:or     DWORD PTR [eax],eax
467da9:add    BYTE PTR [eax],al
467dab:add    BYTE PTR [eax],al
467dad:add    eax,0x200
467db2:add    BYTE PTR [esi],al
467db4:add    BYTE PTR [eax+eax*1],al
467db7:add    eax,DWORD PTR [ecx]
467db9:add    BYTE PTR [eax],al
467dbb:add    BYTE PTR [eax],al
467dbd:add    BYTE PTR [eax],al
467dbf:or     BYTE PTR [esi-0x7e],bl
467dc2:inc    esi
467dc3:add    al,ch
467dc5:jge    0x467e0d
467dc7:add    BYTE PTR [edi+0x7e],bl
467dca:inc    esi
467dcb:add    BYTE PTR [edi-0x26ffb982],ch
467dd1:jle    0x467e19
467dd3:add    BYTE PTR [ebx+0x7f],dl
467dd6:inc    esi
467dd7:add    cl,ch
467dd9:jg     0x467e21
467ddb:add    BYTE PTR [eax+eax*4-0x7f39ffba],al
467de2:inc    esi
467de3:add    bl,ch
467de5:add    BYTE PTR [esi+0x0],0x8d
467de9:test   DWORD PTR [esi+edi*8],ebp
467dec:(bad)
467ded:jmp    (bad)
467dee:call   0x402ff4
467df3:mov    ds:0x46be0c,al
467df8:call   0x40287c
467dfd:cmp    BYTE PTR ds:0x46be0c,0x0
467e04:jne    0x467e20
467e06:mov    eax,ds:0x46bc3c
467e0b:mov    eax,DWORD PTR [eax+0x3c8]
467e11:mov    edx,0x1
467e16:call   0x42c0e4
467e1b:jmp    0x46826e
467e20:mov    eax,ds:0x46bc3c
467e25:mov    eax,DWORD PTR [eax+0x3c8]
467e2b:xor    edx,edx
467e2d:call   0x42c0e4
467e32:lea    edx,[ebp-0x1d8]
467e38:xor    eax,eax
467e3a:mov    al,ds:0x46be0c
467e3f:call   0x408684
467e44:mov    edx,DWORD PTR [ebp-0x1d8]
467e4a:mov    eax,ds:0x46bc3c
467e4f:mov    eax,DWORD PTR [eax+0x404]
467e55:call   0x463a60
467e5a:jmp    0x46826e
467e5f:lea    eax,[ebp-0x1d4]
467e65:call   0x402f88
467e6a:mov    edx,0x46be10
467e6f:mov    ecx,0x32
467e74:lea    eax,[ebp-0x1d4]
467e7a:call   0x4030cc
467e7f:call   0x40287c
467e84:lea    eax,[ebp-0x1dc]
467e8a:mov    edx,0x46be10
467e8f:call   0x40497c
467e94:mov    edx,DWORD PTR [ebp-0x1dc]
467e9a:mov    eax,ds:0x46bc3c
467e9f:mov    eax,DWORD PTR [eax+0x3c4]
467ea5:call   0x441348
467eaa:jmp    0x46826e
467eaf:lea    eax,[ebp-0x1d4]
467eb5:call   0x402ff4
467eba:mov    ds:0x46be4b,al
467ebf:lea    eax,[ebp-0x1d4]
467ec5:call   0x402ff4
467eca:mov    ds:0x46be4a,al
467ecf:call   0x40287c
467ed4:jmp    0x46826e
467ed9:add    BYTE PTR [ebp-0x1],0x1
467edd:jae    0x467ee4
467edf:call   0x403908
467ee4:mov    al,ds:0x46be4a
467ee9:test   al,al
467eeb:jbe    0x467f3e
467eed:mov    BYTE PTR [ebp-0x5],al
467ef0:mov    bl,0x1
467ef2:lea    eax,[ebp-0x1d4]
467ef8:call   0x402ff4
467efd:xor    edx,edx
467eff:mov    dl,bl
467f01:dec    edx
467f02:cmp    edx,0x1d
467f05:jbe    0x467f0c
467f07:call   0x403900
467f0c:inc    edx
467f0d:xor    ecx,ecx
467f0f:mov    cl,BYTE PTR [ebp-0x1]
467f12:dec    ecx
467f13:cmp    ecx,0xe
467f16:jbe    0x467f1d
467f18:call   0x403900
467f1d:inc    ecx
467f1e:imul   ecx,ecx,0xf
467f21:jno    0x467f28
467f23:call   0x403908
467f28:lea    ecx,[ecx*2+0x46bc44]
467f2f:mov    BYTE PTR [ecx+edx*1-0x1f],al
467f33:call   0x40287c
467f38:inc    ebx
467f39:dec    BYTE PTR [ebp-0x5]
467f3c:jne    0x467ef2
467f3e:lea    eax,[ebp-0x1d4]
467f44:call   0x4030d8
467f49:call   0x40287c
467f4e:jmp    0x46826e
467f53:add    BYTE PTR [ebp-0x2],0x1
467f57:jae    0x467f5e
467f59:call   0x403908
467f5e:cmp    BYTE PTR [ebp-0x2],0x4
467f62:ja     0x467fd4
467f64:lea    eax,[ebp-0x1d4]
467f6a:call   0x402ff4
467f6f:mov    ebx,eax
467f71:lea    eax,[ebp-0x1d4]
467f77:call   0x402ff4
467f7c:mov    edx,eax
467f7e:call   0x40287c
467f83:xor    eax,eax
467f85:mov    al,dl
467f87:dec    eax
467f88:cmp    eax,0x1d
467f8b:jbe    0x467f92
467f8d:call   0x403900
467f92:inc    eax
467f93:xor    edx,edx
467f95:mov    dl,bl
467f97:dec    edx
467f98:cmp    edx,0xe
467f9b:jbe    0x467fa2
467f9d:call   0x403900
467fa2:inc    edx
467fa3:imul   edx,edx,0xf
467fa6:jno    0x467fad
467fa8:call   0x403908
467fad:lea    edx,[edx*2+0x46bc44]
467fb4:xor    ecx,ecx
467fb6:mov    cl,BYTE PTR [ebp-0x2]
467fb9:add    ecx,0x2
467fbc:jno    0x467fc3
467fbe:call   0x403908
467fc3:cmp    ecx,0xff
467fc9:jbe    0x467fd0
467fcb:call   0x403900
467fd0:mov    BYTE PTR [edx+eax*1-0x1f],cl
467fd4:lea    eax,[ebp-0x1d4]
467fda:call   0x4030d8
467fdf:call   0x40287c
467fe4:jmp    0x46826e
467fe9:cmp    BYTE PTR [ebp-0x3],0x0
467fed:jne    0x46801a
467fef:lea    eax,[ebp-0x1d4]
467ff5:call   0x402ff4
467ffa:lea    eax,[ebp-0x1d4]
468000:call   0x4030d8
468005:call   0x40287c
46800a:add    BYTE PTR [ebp-0x3],0x1
46800e:jae    0x468015
468010:call   0x403908
468015:jmp    0x46826e
46801a:lea    eax,[ebp-0x1d4]
468020:call   0x402ff4
468025:mov    ebx,eax
468027:lea    eax,[ebp-0x1d4]
46802d:call   0x402ff4
468032:mov    edx,eax
468034:call   0x40287c
468039:xor    eax,eax
46803b:mov    al,dl
46803d:dec    eax
46803e:cmp    eax,0x1d
468041:jbe    0x468048
468043:call   0x403900
468048:inc    eax
468049:xor    edx,edx
46804b:mov    dl,bl
46804d:dec    edx
46804e:cmp    edx,0xe
468051:jbe    0x468058
468053:call   0x403900
468058:inc    edx
468059:imul   edx,edx,0xf
46805c:jno    0x468063
46805e:call   0x403908
468063:lea    edx,[edx*2+0x46bc44]
46806a:mov    BYTE PTR [edx+eax*1-0x1f],0x7
46806f:lea    eax,[ebp-0x1d4]
468075:call   0x4030d8
46807a:call   0x40287c
46807f:jmp    0x46826e
468084:lea    eax,[ebp-0x1d4]
46808a:call   0x402ff4
46808f:mov    ds:0x46be49,al
468094:call   0x40287c
468099:lea    edx,[ebp-0x1e0]
46809f:xor    eax,eax
4680a1:mov    al,ds:0x46be49
4680a6:call   0x408684
4680ab:mov    edx,DWORD PTR [ebp-0x1e0]
4680b1:mov    eax,ds:0x46bc3c
4680b6:mov    eax,DWORD PTR [eax+0x3bc]
4680bc:call   0x463a60
4680c1:jmp    0x46826e
4680c6:lea    eax,[ebp-0x1d4]
4680cc:call   0x402ff4
4680d1:mov    ds:0x46be06,al
4680d6:lea    eax,[ebp-0x1d4]
4680dc:call   0x4030d8
4680e1:call   0x40287c
4680e6:jmp    0x46826e
4680eb:mov    bl,0x5
4680ed:mov    esi,0x46be44
4680f2:lea    eax,[ebp-0x1d4]
4680f8:call   0x402ff4
4680fd:mov    edx,eax
4680ff:call   0x40287c
468104:test   dl,dl
468106:jne    0x46810d
468108:mov    BYTE PTR [esi],0x0
46810b:jmp    0x468110
46810d:mov    BYTE PTR [esi],0x1
468110:inc    esi
468111:dec    bl
468113:jne    0x4680f2
468115:mov    bl,0x1
468117:mov    esi,0x46be44
46811c:xor    eax,eax
46811e:mov    al,bl
468120:cmp    eax,0x5
468123:ja     0x468251
468129:jmp    DWORD PTR [eax*4+0x468130]
468130:push   ecx
468131:add    BYTE PTR [esi+0x0],0x48
468135:add    DWORD PTR [esi+0x0],0x468181
46813c:mov    edx,0xed004681
468141:add    DWORD PTR [esi+0x0],0x468220
468148:cmp    BYTE PTR [esi],0x1
46814b:jne    0x468167
46814d:mov    eax,ds:0x46bc3c
468152:mov    eax,DWORD PTR [eax+0x3dc]
468158:mov    dl,0x1
46815a:mov    ecx,DWORD PTR [eax]
46815c:call   DWORD PTR [ecx+0xcc]
468162:jmp    0x468251
468167:mov    eax,ds:0x46bc3c
46816c:mov    eax,DWORD PTR [eax+0x3dc]
468172:xor    edx,edx
468174:mov    ecx,DWORD PTR [eax]
468176:call   DWORD PTR [ecx+0xcc]
46817c:jmp    0x468251
468181:cmp    BYTE PTR [esi],0x1
468184:jne    0x4681a0
468186:mov    eax,ds:0x46bc3c
46818b:mov    eax,DWORD PTR [eax+0x3e4]
468191:mov    dl,0x1
468193:mov    ecx,DWORD PTR [eax]
468195:call   DWORD PTR [ecx+0xcc]
46819b:jmp    0x468251
4681a0:mov    eax,ds:0x46bc3c
4681a5:mov    eax,DWORD PTR [eax+0x3e4]
4681ab:xor    edx,edx
4681ad:mov    ecx,DWORD PTR [eax]
4681af:call   DWORD PTR [ecx+0xcc]
4681b5:jmp    0x468251
4681ba:cmp    BYTE PTR [esi],0x1
4681bd:jne    0x4681d6
4681bf:mov    eax,ds:0x46bc3c
4681c4:mov    eax,DWORD PTR [eax+0x3ec]
4681ca:mov    dl,0x1
4681cc:mov    ecx,DWORD PTR [eax]
4681ce:call   DWORD PTR [ecx+0xcc]
4681d4:jmp    0x468251
4681d6:mov    eax,ds:0x46bc3c
4681db:mov    eax,DWORD PTR [eax+0x3ec]
4681e1:xor    edx,edx
4681e3:mov    ecx,DWORD PTR [eax]
4681e5:call   DWORD PTR [ecx+0xcc]
4681eb:jmp    0x468251
4681ed:cmp    BYTE PTR [esi],0x1
4681f0:jne    0x468209
4681f2:mov    eax,ds:0x46bc3c
4681f7:mov    eax,DWORD PTR [eax+0x3f4]
4681fd:mov    dl,0x1
4681ff:mov    ecx,DWORD PTR [eax]
468201:call   DWORD PTR [ecx+0xcc]
468207:jmp    0x468251
468209:mov    eax,ds:0x46bc3c
46820e:mov    eax,DWORD PTR [eax+0x3f4]
468214:xor    edx,edx
468216:mov    ecx,DWORD PTR [eax]
468218:call   DWORD PTR [ecx+0xcc]
46821e:jmp    0x468251
468220:cmp    BYTE PTR [esi],0x1
468223:jne    0x46823c
468225:mov    eax,ds:0x46bc3c
46822a:mov    eax,DWORD PTR [eax+0x3fc]
468230:mov    dl,0x1
468232:mov    ecx,DWORD PTR [eax]
468234:call   DWORD PTR [ecx+0xcc]
46823a:jmp    0x468251
46823c:mov    eax,ds:0x46bc3c
468241:mov    eax,DWORD PTR [eax+0x3fc]
468247:xor    edx,edx
468249:mov    ecx,DWORD PTR [eax]
46824b:call   DWORD PTR [ecx+0xcc]
468251:inc    ebx
468252:inc    esi
468253:cmp    bl,0x6
468256:jne    0x46811c
46825c:jmp    0x46826e
46825e:lea    eax,[ebp-0x1d4]
468264:call   0x4030d8
468269:call   0x40287c
46826e:lea    eax,[ebp-0x1d4]
468274:call   0x402ef4
468279:call   0x40287c
46827e:test   al,al
468280:je     0x467d78
468286:lea    eax,[ebp-0x1d4]
46828c:call   0x402d50
468291:call   0x40287c
468296:xor    eax,eax
468298:pop    edx
468299:pop    ecx
46829a:pop    ecx
46829b:mov    DWORD PTR fs:[eax],edx
46829e:jmp    0x4682c3
4682a0:jmp    0x403e68
4682a5:push   0x0
4682a7:mov    cx,WORD PTR ds:0x46830c
4682ae:mov    dl,0x1
4682b0:mov    eax,0x468318
4682b5:call   0x429b7c
4682ba:mov    BYTE PTR [ebp-0x4],0x0
4682be:call   0x4041d0
4682c3:cmp    BYTE PTR [ebp-0x4],0x0
4682c7:je     0x4682db
4682c9:mov    bl,0x1
4682cb:mov    BYTE PTR ds:0x46be50,0x1
4682d2:mov    BYTE PTR ds:0x46be51,0x0
4682d9:jmp    0x4682dd
4682db:xor    ebx,ebx
4682dd:xor    eax,eax
4682df:pop    edx
4682e0:pop    ecx
4682e1:pop    ecx
4682e2:mov    DWORD PTR fs:[eax],edx
4682e5:push   0x468302
4682ea:lea    eax,[ebp-0x1e0]
4682f0:mov    edx,0x3
4682f5:call   0x40473c
4682fa:ret
4682fb:jmp    0x40411c
468300:jmp    0x4682ea
468302:mov    eax,ebx
468304:pop    edi
468305:pop    esi
468306:pop    ebx
468307:mov    esp,ebp
468309:pop    ebp
46830a:ret
