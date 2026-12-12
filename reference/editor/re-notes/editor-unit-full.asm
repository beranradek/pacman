465fcc:push   ebx
465fcd:push   esi
465fce:push   edi
465fcf:push   ebp
465fd0:mov    ebp,0x46bc3c
465fd5:mov    eax,DWORD PTR [ebp+0x0]
465fd8:mov    eax,DWORD PTR [eax+0x418]
465fde:mov    esi,DWORD PTR [eax+0x160]
465fe4:xor    edx,edx
465fe6:mov    eax,DWORD PTR [esi+0x14]
465fe9:call   0x41d8b8
465fee:xor    edx,edx
465ff0:mov    eax,DWORD PTR [esi+0x10]
465ff3:call   0x41d5d8
465ff8:mov    eax,DWORD PTR [ebp+0x0]
465ffb:mov    eax,DWORD PTR [eax+0x418]
466001:mov    edx,DWORD PTR [eax+0x48]
466004:push   edx
466005:mov    eax,DWORD PTR [eax+0x4c]
466008:push   eax
466009:xor    ecx,ecx
46600b:xor    edx,edx
46600d:mov    eax,esi
46600f:call   0x41dd60
466014:mov    edx,0xffffff
466019:mov    eax,DWORD PTR [esi+0x10]
46601c:call   0x41d5d8
466021:mov    bl,0x1
466023:xor    eax,eax
466025:mov    al,bl
466027:imul   edi,eax,0x1a
46602a:jno    0x466031
46602c:call   0x403908
466031:mov    edx,edi
466033:xor    ecx,ecx
466035:mov    eax,esi
466037:call   0x41dd34
46603c:mov    eax,DWORD PTR [ebp+0x0]
46603f:mov    eax,DWORD PTR [eax+0x418]
466045:mov    ecx,DWORD PTR [eax+0x4c]
466048:mov    edx,edi
46604a:mov    eax,esi
46604c:call   0x41dcd4
466051:inc    ebx
466052:cmp    bl,0x1e
466055:jne    0x466023
466057:mov    bl,0x1
466059:xor    eax,eax
46605b:mov    al,bl
46605d:imul   edi,eax,0x1a
466060:jno    0x466067
466062:call   0x403908
466067:mov    ecx,edi
466069:xor    edx,edx
46606b:mov    eax,esi
46606d:call   0x41dd34
466072:mov    ecx,edi
466074:mov    eax,DWORD PTR [ebp+0x0]
466077:mov    eax,DWORD PTR [eax+0x418]
46607d:mov    edx,DWORD PTR [eax+0x48]
466080:mov    eax,esi
466082:call   0x41dcd4
466087:inc    ebx
466088:cmp    bl,0xf
46608b:jne    0x466059
46608d:pop    ebp
46608e:pop    edi
46608f:pop    esi
466090:pop    ebx
466091:ret
466092:mov    eax,eax
466094:push   ebp
466095:mov    ebp,esp
466097:xor    ecx,ecx
466099:push   ecx
46609a:push   ecx
46609b:push   ecx
46609c:push   ecx
46609d:push   ebx
46609e:push   esi
46609f:push   edi
4660a0:xor    eax,eax
4660a2:push   ebp
4660a3:push   0x4662a9
4660a8:push   DWORD PTR fs:[eax]
4660ab:mov    DWORD PTR fs:[eax],esp
4660ae:mov    bl,0xf
4660b0:mov    esi,0x46bc44
4660b5:mov    dl,0x1e
4660b7:mov    eax,esi
4660b9:mov    BYTE PTR [eax],0x0
4660bc:inc    eax
4660bd:dec    dl
4660bf:jne    0x4660b9
4660c1:add    esi,0x1e
4660c4:dec    bl
4660c6:jne    0x4660b5
4660c8:mov    bl,0x4
4660ca:mov    eax,0x46be08
4660cf:mov    BYTE PTR [eax],0x0
4660d2:inc    eax
4660d3:dec    bl
4660d5:jne    0x4660cf
4660d7:mov    BYTE PTR ds:0x46bc40,0x0
4660de:mov    BYTE PTR ds:0x46be06,0x0
4660e5:mov    eax,ds:0x46bc3c
4660ea:mov    eax,DWORD PTR [eax+0x3a4]
4660f0:mov    edx,0x4662c0
4660f5:call   0x441348
4660fa:call   0x465fcc
4660ff:mov    esi,0x4662c8
466104:mov    edi,0x46be10
466109:movs   DWORD PTR es:[edi],DWORD PTR ds:[esi]
46610a:movs   WORD PTR es:[edi],WORD PTR ds:[esi]
46610c:movs   BYTE PTR es:[edi],BYTE PTR ds:[esi]
46610d:lea    eax,[ebp-0x4]
466110:mov    edx,0x46be10
466115:call   0x40497c
46611a:mov    edx,DWORD PTR [ebp-0x4]
46611d:mov    eax,ds:0x46bc3c
466122:mov    eax,DWORD PTR [eax+0x3c4]
466128:call   0x441348
46612d:mov    BYTE PTR ds:0x46be49,0x1
466134:lea    edx,[ebp-0x8]
466137:xor    eax,eax
466139:mov    al,ds:0x46be49
46613e:call   0x408684
466143:mov    edx,DWORD PTR [ebp-0x8]
466146:mov    eax,ds:0x46bc3c
46614b:mov    eax,DWORD PTR [eax+0x3bc]
466151:call   0x463a60
466156:mov    BYTE PTR ds:0x46be0c,0x15
46615d:lea    edx,[ebp-0xc]
466160:xor    eax,eax
466162:mov    al,ds:0x46be0c
466167:call   0x408684
46616c:mov    edx,DWORD PTR [ebp-0xc]
46616f:mov    eax,ds:0x46bc3c
466174:mov    eax,DWORD PTR [eax+0x404]
46617a:call   0x463a60
46617f:mov    eax,ds:0x46bc3c
466184:mov    eax,DWORD PTR [eax+0x3c8]
46618a:xor    edx,edx
46618c:call   0x42c0e4
466191:mov    bl,0x1
466193:mov    esi,0x46be44
466198:mov    BYTE PTR [esi],0x0
46619b:xor    eax,eax
46619d:mov    al,bl
46619f:cmp    eax,0x5
4661a2:ja     0x466238
4661a8:jmp    DWORD PTR [eax*4+0x4661af]
4661af:cmp    BYTE PTR [edx+0x46],ah
4661b2:add    bh,al
4661b4:popa
4661b5:inc    esi
4661b6:add    dh,bl
4661b8:popa
4661b9:inc    esi
4661ba:add    ch,dh
4661bc:popa
4661bd:inc    esi
4661be:add    BYTE PTR [edx+eiz*2],cl
4661c1:inc    esi
4661c2:add    BYTE PTR [ebx],ah
4661c4:bound  eax,QWORD PTR [esi+0x0]
4661c7:mov    eax,ds:0x46bc3c
4661cc:mov    eax,DWORD PTR [eax+0x3dc]
4661d2:xor    edx,edx
4661d4:mov    ecx,DWORD PTR [eax]
4661d6:call   DWORD PTR [ecx+0xcc]
4661dc:jmp    0x466238
4661de:mov    eax,ds:0x46bc3c
4661e3:mov    eax,DWORD PTR [eax+0x3e4]
4661e9:xor    edx,edx
4661eb:mov    ecx,DWORD PTR [eax]
4661ed:call   DWORD PTR [ecx+0xcc]
4661f3:jmp    0x466238
4661f5:mov    eax,ds:0x46bc3c
4661fa:mov    eax,DWORD PTR [eax+0x3ec]
466200:xor    edx,edx
466202:mov    ecx,DWORD PTR [eax]
466204:call   DWORD PTR [ecx+0xcc]
46620a:jmp    0x466238
46620c:mov    eax,ds:0x46bc3c
466211:mov    eax,DWORD PTR [eax+0x3f4]
466217:xor    edx,edx
466219:mov    ecx,DWORD PTR [eax]
46621b:call   DWORD PTR [ecx+0xcc]
466221:jmp    0x466238
466223:mov    eax,ds:0x46bc3c
466228:mov    eax,DWORD PTR [eax+0x3fc]
46622e:xor    edx,edx
466230:mov    ecx,DWORD PTR [eax]
466232:call   DWORD PTR [ecx+0xcc]
466238:inc    ebx
466239:inc    esi
46623a:cmp    bl,0x6
46623d:jne    0x466198
466243:mov    eax,0x46be4c
466248:mov    edx,0x4662d8
46624d:call   0x40476c
466252:lea    eax,[ebp-0x10]
466255:mov    ecx,DWORD PTR ds:0x46be4c
46625b:mov    edx,0x4662ec
466260:call   0x404a24
466265:mov    edx,DWORD PTR [ebp-0x10]
466268:mov    eax,ds:0x46bc3c
46626d:call   0x441348
466272:mov    BYTE PTR ds:0x46be4b,0xf
466279:mov    BYTE PTR ds:0x46be4a,0x1e
466280:mov    BYTE PTR ds:0x46be50,0x0
466287:mov    BYTE PTR ds:0x46be51,0x0
46628e:xor    eax,eax
466290:pop    edx
466291:pop    ecx
466292:pop    ecx
466293:mov    DWORD PTR fs:[eax],edx
466296:push   0x4662b0
46629b:lea    eax,[ebp-0x10]
46629e:mov    edx,0x4
4662a3:call   0x40473c
4662a8:ret
4662a9:jmp    0x40411c
4662ae:jmp    0x46629b
4662b0:pop    edi
4662b1:pop    esi
4662b2:pop    ebx
4662b3:mov    esp,ebp
4662b5:pop    ebp
4662b6:ret
4662b7:add    bh,bh
4662b9:(bad)
4662ba:(bad)
4662bb:inc    DWORD PTR [eax+eax*1]
4662be:add    BYTE PTR [eax],al
4662c0:inc    edi
4662c1:jne    0x466330
4662c3:popa
4662c4:add    BYTE PTR [eax],al
4662c6:add    BYTE PTR [eax],al
4662c8:push   es
4662c9:outs   dx,BYTE PTR ds:[esi]
4662ca:outs   dx,DWORD PTR ds:[esi]
4662cb:outs   dx,BYTE PTR ds:[esi]
4662cc:popa
4662cd:ins    DWORD PTR es:[edi],dx
4662ce:gs add bh,bh
4662d1:(bad)
4662d2:(bad)
4662d3:dec    DWORD PTR [edx]
4662d5:add    BYTE PTR [eax],al
4662d7:add    BYTE PTR [esi+0x6f],cl
4662da:jbe    0x4662d9
4662dc:and    BYTE PTR [ebp+eiz*2+0x76],ch
4662e0:gs ins BYTE PTR es:[edi],dx
4662e2:add    BYTE PTR [eax],al
4662e4:(bad)
4662e5:(bad)
4662e6:(bad)
4662e7:call   DWORD PTR [eax]
4662e9:add    BYTE PTR [eax],al
4662eb:add    BYTE PTR [eax+0x61],dl
4662ee:arpl   WORD PTR [ebp+0x61],ebp
4662f1:outs   dx,BYTE PTR ds:[esi]
4662f2:and    BYTE PTR [ebp+0x64],al
4662f5:imul   esi,DWORD PTR [edi+ebp*2+0x72],0x202d20
4662fc:
4662fd:add    BYTE PTR [eax],al
4662ff:add    BYTE PTR [ebx-0x75],dl
466302:or     eax,0x46bc3c
466307:mov    ecx,DWORD PTR [ecx+0x418]
46630d:mov    ecx,DWORD PTR [ecx+0x160]
466313:xor    ebx,ebx
466315:mov    bl,BYTE PTR ds:0x46bc40
46631b:cmp    ebx,0xc
46631e:ja     0x4664fd
466324:jmp    DWORD PTR [ebx*4+0x46632b]
46632b:pop    edi
46632c:arpl   WORD PTR [esi+0x0],eax
46632f:jg     0x466394
466331:inc    esi
466332:add    BYTE PTR [edi-0x40ffb99d],bl
466338:arpl   WORD PTR [esi+0x0],eax
46633b:fbld   TBYTE PTR [ebx+0x46]
46633e:add    bh,bh
466340:arpl   WORD PTR [esi+0x0],eax
466343:pop    ds
466344:fs inc esi
466346:add    BYTE PTR [edi],bh
466348:fs inc esi
46634a:add    BYTE PTR [edi+0x64],bl
46634d:inc    esi
46634e:add    BYTE PTR [edi+0x64],bh
466351:inc    esi
466352:add    BYTE PTR [edi-0x40ffb99c],bl
466358:fs inc esi
46635a:add    bh,bl
46635c:fs inc esi
46635e:add    BYTE PTR [ebx+0x46bc3c1d],cl
466364:add    BYTE PTR [ebx+0x3b09b],cl
46636a:add    BYTE PTR [ebx+0x1689b],cl
466370:add    BYTE PTR [ebx-0x6eacf3a5],cl
466376:xchg   edx,ecx
466378:call   0x41dbb0
46637d:pop    ebx
46637e:ret
46637f:mov    ebx,DWORD PTR ds:0x46bc3c
466385:mov    ebx,DWORD PTR [ebx+0x374]
46638b:mov    ebx,DWORD PTR [ebx+0x168]
466391:mov    ebx,DWORD PTR [ebx+0xc]
466394:push   ebx
466395:xchg   ecx,eax
466396:xchg   edx,ecx
466398:call   0x41dbb0
46639d:pop    ebx
46639e:ret
46639f:mov    ebx,DWORD PTR ds:0x46bc3c
4663a5:mov    ebx,DWORD PTR [ebx+0x378]
4663ab:mov    ebx,DWORD PTR [ebx+0x168]
4663b1:mov    ebx,DWORD PTR [ebx+0xc]
4663b4:push   ebx
4663b5:xchg   ecx,eax
4663b6:xchg   edx,ecx
4663b8:call   0x41dbb0
4663bd:pop    ebx
4663be:ret
4663bf:mov    ebx,DWORD PTR ds:0x46bc3c
4663c5:mov    ebx,DWORD PTR [ebx+0x37c]
4663cb:mov    ebx,DWORD PTR [ebx+0x168]
4663d1:mov    ebx,DWORD PTR [ebx+0xc]
4663d4:push   ebx
4663d5:xchg   ecx,eax
4663d6:xchg   edx,ecx
4663d8:call   0x41dbb0
4663dd:pop    ebx
4663de:ret
4663df:mov    ebx,DWORD PTR ds:0x46bc3c
4663e5:mov    ebx,DWORD PTR [ebx+0x380]
4663eb:mov    ebx,DWORD PTR [ebx+0x168]
4663f1:mov    ebx,DWORD PTR [ebx+0xc]
4663f4:push   ebx
4663f5:xchg   ecx,eax
4663f6:xchg   edx,ecx
4663f8:call   0x41dbb0
4663fd:pop    ebx
4663fe:ret
4663ff:mov    ebx,DWORD PTR ds:0x46bc3c
466405:mov    ebx,DWORD PTR [ebx+0x424]
46640b:mov    ebx,DWORD PTR [ebx+0x168]
466411:mov    ebx,DWORD PTR [ebx+0xc]
466414:push   ebx
466415:xchg   ecx,eax
466416:xchg   edx,ecx
466418:call   0x41dbb0
46641d:pop    ebx
46641e:ret
46641f:mov    ebx,DWORD PTR ds:0x46bc3c
466425:mov    ebx,DWORD PTR [ebx+0x428]
46642b:mov    ebx,DWORD PTR [ebx+0x168]
466431:mov    ebx,DWORD PTR [ebx+0xc]
466434:push   ebx
466435:xchg   ecx,eax
466436:xchg   edx,ecx
466438:call   0x41dbb0
46643d:pop    ebx
46643e:ret
46643f:mov    ebx,DWORD PTR ds:0x46bc3c
466445:mov    ebx,DWORD PTR [ebx+0x384]
46644b:mov    ebx,DWORD PTR [ebx+0x168]
466451:mov    ebx,DWORD PTR [ebx+0xc]
466454:push   ebx
466455:xchg   ecx,eax
466456:xchg   edx,ecx
466458:call   0x41dbb0
46645d:pop    ebx
46645e:ret
46645f:mov    ebx,DWORD PTR ds:0x46bc3c
466465:mov    ebx,DWORD PTR [ebx+0x388]
46646b:mov    ebx,DWORD PTR [ebx+0x168]
466471:mov    ebx,DWORD PTR [ebx+0xc]
466474:push   ebx
466475:xchg   ecx,eax
466476:xchg   edx,ecx
466478:call   0x41dbb0
46647d:pop    ebx
46647e:ret
46647f:mov    ebx,DWORD PTR ds:0x46bc3c
466485:mov    ebx,DWORD PTR [ebx+0x38c]
46648b:mov    ebx,DWORD PTR [ebx+0x168]
466491:mov    ebx,DWORD PTR [ebx+0xc]
466494:push   ebx
466495:xchg   ecx,eax
466496:xchg   edx,ecx
466498:call   0x41dbb0
46649d:pop    ebx
46649e:ret
46649f:mov    ebx,DWORD PTR ds:0x46bc3c
4664a5:mov    ebx,DWORD PTR [ebx+0x390]
4664ab:mov    ebx,DWORD PTR [ebx+0x168]
4664b1:mov    ebx,DWORD PTR [ebx+0xc]
4664b4:push   ebx
4664b5:xchg   ecx,eax
4664b6:xchg   edx,ecx
4664b8:call   0x41dbb0
4664bd:pop    ebx
4664be:ret
4664bf:mov    ebx,DWORD PTR ds:0x46bc3c
4664c5:mov    ebx,DWORD PTR [ebx+0x394]
4664cb:mov    ebx,DWORD PTR [ebx+0x168]
4664d1:mov    ebx,DWORD PTR [ebx+0xc]
4664d4:push   ebx
4664d5:xchg   ecx,eax
4664d6:xchg   edx,ecx
4664d8:call   0x41dbb0
4664dd:pop    ebx
4664de:ret
4664df:mov    ebx,DWORD PTR ds:0x46bc3c
4664e5:mov    ebx,DWORD PTR [ebx+0x398]
4664eb:mov    ebx,DWORD PTR [ebx+0x168]
4664f1:mov    ebx,DWORD PTR [ebx+0xc]
4664f4:push   ebx
4664f5:xchg   ecx,eax
4664f6:xchg   edx,ecx
4664f8:call   0x41dbb0
4664fd:pop    ebx
4664fe:ret
4664ff:nop
466500:push   ebx
466501:push   esi
466502:push   edi
466503:push   ebp
466504:add    esp,0xfffffff8
466507:mov    BYTE PTR [esp],dl
46650a:mov    ebx,eax
46650c:mov    esi,0x46bc40
466511:mov    edi,0x46bc44
466516:call   0x465fcc
46651b:test   bl,bl
46651d:jbe    0x46666e
466523:mov    BYTE PTR [esp+0x3],bl
466527:mov    BYTE PTR [esp+0x1],0x1
46652c:mov    al,BYTE PTR [esp]
46652f:test   al,al
466531:jbe    0x466660
466537:mov    BYTE PTR [esp+0x4],al
46653b:mov    bl,0x1
46653d:xor    eax,eax
46653f:mov    al,bl
466541:sub    eax,0x1
466544:jno    0x46654b
466546:call   0x403908
46654b:imul   eax,eax,0x1a
46654e:jno    0x466555
466550:call   0x403908
466555:add    eax,0x1
466558:jno    0x46655f
46655a:call   0x403908
46655f:xor    edx,edx
466561:mov    dl,BYTE PTR [esp+0x1]
466565:sub    edx,0x1
466568:jno    0x46656f
46656a:call   0x403908
46656f:imul   edx,edx,0x1a
466572:jno    0x466579
466574:call   0x403908
466579:add    edx,0x1
46657c:jno    0x466583
46657e:call   0x403908
466583:mov    cl,BYTE PTR [esi]
466585:mov    BYTE PTR [esp+0x2],cl
466589:mov    ebp,ebx
46658b:and    ebp,0xff
466591:dec    ebp
466592:cmp    ebp,0x1d
466595:jbe    0x46659c
466597:call   0x403900
46659c:inc    ebp
46659d:xor    ecx,ecx
46659f:mov    cl,BYTE PTR [esp+0x1]
4665a3:dec    ecx
4665a4:cmp    ecx,0xe
4665a7:jbe    0x4665ae
4665a9:call   0x403900
4665ae:inc    ecx
4665af:imul   ecx,ecx,0xf
4665b2:jno    0x4665b9
4665b4:call   0x403908
4665b9:lea    ecx,[edi+ecx*2]
4665bc:movzx  ecx,BYTE PTR [ecx+ebp*1-0x1f]
4665c1:cmp    ecx,0x2
4665c4:jg     0x4665d1
4665c6:je     0x4665f2
4665c8:sub    ecx,0x1
4665cb:jb     0x4665e3
4665cd:je     0x4665e8
4665cf:jmp    0x46664a
4665d1:add    ecx,0xfffffffd
4665d4:sub    ecx,0x4
4665d7:jb     0x4665f7
4665d9:sub    ecx,0xf9
4665df:jb     0x466647
4665e1:jmp    0x46664a
4665e3:mov    BYTE PTR [esi],0x0
4665e6:jmp    0x46664a
4665e8:mov    cl,BYTE PTR ds:0x46be06
4665ee:mov    BYTE PTR [esi],cl
4665f0:jmp    0x46664a
4665f2:mov    BYTE PTR [esi],0x7
4665f5:jmp    0x46664a
4665f7:mov    ebp,ebx
4665f9:and    ebp,0xff
4665ff:dec    ebp
466600:cmp    ebp,0x1d
466603:jbe    0x46660a
466605:call   0x403900
46660a:inc    ebp
46660b:xor    ecx,ecx
46660d:mov    cl,BYTE PTR [esp+0x1]
466611:dec    ecx
466612:cmp    ecx,0xe
466615:jbe    0x46661c
466617:call   0x403900
46661c:inc    ecx
46661d:imul   ecx,ecx,0xf
466620:jno    0x466627
466622:call   0x403908
466627:lea    ecx,[edi+ecx*2]
46662a:movzx  ecx,BYTE PTR [ecx+ebp*1-0x1f]
46662f:add    ecx,0x5
466632:jno    0x466639
466634:call   0x403908
466639:cmp    ecx,0xc
46663c:jbe    0x466643
46663e:call   0x403900
466643:mov    BYTE PTR [esi],cl
466645:jmp    0x46664a
466647:mov    BYTE PTR [esi],0xc
46664a:call   0x466300
46664f:mov    al,BYTE PTR [esp+0x2]
466653:mov    BYTE PTR [esi],al
466655:inc    ebx
466656:dec    BYTE PTR [esp+0x4]
46665a:jne    0x46653d
466660:inc    BYTE PTR [esp+0x1]
466664:dec    BYTE PTR [esp+0x3]
466668:jne    0x46652c
46666e:pop    ecx
46666f:pop    edx
466670:pop    ebp
466671:pop    edi
466672:pop    esi
466673:pop    ebx
466674:ret
466675:lea    eax,[eax+0x0]
466678:push   ebx
466679:push   esi
46667a:push   edi
46667b:push   ecx
46667c:xor    eax,eax
46667e:mov    al,ds:0x46bc40
466683:cmp    eax,0x6
466686:jbe    0x46668d
466688:call   0x403900
46668d:mov    ds:0x46be06,al
466692:mov    BYTE PTR [esp],0x1
466696:mov    edi,0x46bc44
46669b:mov    bl,0x1
46669d:mov    esi,edi
46669f:cmp    BYTE PTR [esi],0x1
4666a2:jne    0x4666ee
4666a4:xor    eax,eax
4666a6:mov    al,bl
4666a8:sub    eax,0x1
4666ab:jno    0x4666b2
4666ad:call   0x403908
4666b2:imul   eax,eax,0x1a
4666b5:jno    0x4666bc
4666b7:call   0x403908
4666bc:add    eax,0x1
4666bf:jno    0x4666c6
4666c1:call   0x403908
4666c6:xor    edx,edx
4666c8:mov    dl,BYTE PTR [esp]
4666cb:sub    edx,0x1
4666ce:jno    0x4666d5
4666d0:call   0x403908
4666d5:imul   edx,edx,0x1a
4666d8:jno    0x4666df
4666da:call   0x403908
4666df:add    edx,0x1
4666e2:jno    0x4666e9
4666e4:call   0x403908
4666e9:call   0x466300
4666ee:inc    ebx
4666ef:inc    esi
4666f0:cmp    bl,0x1f
4666f3:jne    0x46669f
4666f5:inc    BYTE PTR [esp]
4666f8:add    edi,0x1e
4666fb:cmp    BYTE PTR [esp],0x10
4666ff:jne    0x46669b
466701:pop    edx
466702:pop    edi
466703:pop    esi
466704:pop    ebx
466705:ret
466706:mov    eax,eax
466708:push   ebx
466709:push   esi
46670a:push   edi
46670b:push   ebp
46670c:push   ecx
46670d:mov    edi,0x46bc40
466712:xor    eax,eax
466714:mov    al,BYTE PTR [edi]
466716:sub    eax,0x7
466719:jno    0x466720
46671b:call   0x403908
466720:dec    eax
466721:cmp    eax,0x3
466724:jbe    0x46672b
466726:call   0x403900
46672b:inc    eax
46672c:mov    BYTE PTR [eax+0x46be07],0x1
466733:mov    BYTE PTR [esp],0x1
466737:mov    ebp,0x46bc44
46673c:mov    bl,0x1
46673e:mov    esi,ebp
466740:xor    eax,eax
466742:mov    al,BYTE PTR [esi]
466744:xor    edx,edx
466746:mov    dl,BYTE PTR [edi]
466748:sub    edx,0x5
46674b:jno    0x466752
46674d:call   0x403908
466752:cmp    eax,edx
466754:jne    0x4667af
466756:xor    eax,eax
466758:mov    al,bl
46675a:sub    eax,0x1
46675d:jno    0x466764
46675f:call   0x403908
466764:imul   eax,eax,0x1a
466767:jno    0x46676e
466769:call   0x403908
46676e:add    eax,0x1
466771:jno    0x466778
466773:call   0x403908
466778:xor    edx,edx
46677a:mov    dl,BYTE PTR [esp]
46677d:sub    edx,0x1
466780:jno    0x466787
466782:call   0x403908
466787:imul   edx,edx,0x1a
46678a:jno    0x466791
46678c:call   0x403908
466791:add    edx,0x1
466794:jno    0x46679b
466796:call   0x403908
46679b:mov    cl,BYTE PTR [edi]
46679d:mov    BYTE PTR [esp+0x1],cl
4667a1:mov    BYTE PTR [edi],0x0
4667a4:call   0x466300
4667a9:mov    al,BYTE PTR [esp+0x1]
4667ad:mov    BYTE PTR [edi],al
4667af:inc    ebx
4667b0:inc    esi
4667b1:cmp    bl,0x1f
4667b4:jne    0x466740
4667b6:inc    BYTE PTR [esp]
4667b9:add    ebp,0x1e
4667bc:cmp    BYTE PTR [esp],0x10
4667c0:jne    0x46673c
4667c6:pop    edx
4667c7:pop    ebp
4667c8:pop    edi
4667c9:pop    esi
4667ca:pop    ebx
4667cb:ret
4667cc:push   ebx
4667cd:push   esi
4667ce:push   edi
4667cf:push   ecx
4667d0:mov    BYTE PTR [esp],dl
4667d3:mov    ebx,eax
4667d5:movzx  esi,BYTE PTR [esp]
4667d9:dec    esi
4667da:cmp    esi,0x1d
4667dd:jbe    0x4667e4
4667df:call   0x403900
4667e4:inc    esi
4667e5:xor    eax,eax
4667e7:mov    al,bl
4667e9:dec    eax
4667ea:cmp    eax,0xe
4667ed:jbe    0x4667f4
4667ef:call   0x403900
4667f4:inc    eax
4667f5:imul   edi,eax,0xf
4667f8:jno    0x4667ff
4667fa:call   0x403908
4667ff:lea    eax,[edi*2+0x46bc44]
466806:mov    al,BYTE PTR [eax+esi*1-0x1f]
46680a:mov    edx,eax
46680c:add    dl,0xfd
46680f:sub    dl,0x4
466812:jae    0x466857
466814:xor    edx,edx
466816:mov    dl,bl
466818:dec    edx
466819:cmp    edx,0xe
46681c:jbe    0x466823
46681e:call   0x403900
466823:inc    edx
466824:xor    edx,edx
466826:mov    dl,BYTE PTR [esp]
466829:dec    edx
46682a:cmp    edx,0x1d
46682d:jbe    0x466834
46682f:call   0x403900
466834:inc    edx
466835:and    eax,0xff
46683a:sub    eax,0x2
46683d:jno    0x466844
46683f:call   0x403908
466844:dec    eax
466845:cmp    eax,0x3
466848:jbe    0x46684f
46684a:call   0x403900
46684f:inc    eax
466850:mov    BYTE PTR [eax+0x46be07],0x0
466857:xor    eax,eax
466859:mov    al,ds:0x46bc40
46685e:cmp    eax,0xc
466861:ja     0x4669e6
466867:mov    al,BYTE PTR [eax+0x466874]
46686d:jmp    DWORD PTR [eax*4+0x466881]
466874:add    DWORD PTR [edx],eax
466876:add    al,BYTE PTR [edx]
466878:add    al,BYTE PTR [edx]
46687a:add    al,BYTE PTR [ebx]
46687c:add    al,0x4
46687e:add    al,0x4
466880:add    eax,0x4669e6
466885:cdq
466886:push   0x68cb0046
46688b:inc    esi
46688c:add    BYTE PTR [eax],bh
46688e:imul   eax,DWORD PTR [esi+0x0],0x466967
466895:mov    ecx,0x33004669
46689a:ror    BYTE PTR [edx-0x7cb7dbfc],0xf8
4668a1:sbb    eax,0x57e80576
4668a6:sar    cl,1
4668a8:inc    DWORD PTR [eax+0x33]
4668ab:ror    BYTE PTR [edx-0x77cb73d],0xe
4668b2:jbe    0x4668b9
4668b4:call   0x403900
4668b9:inc    eax
4668ba:lea    eax,[edi*2+0x46bc44]
4668c1:mov    BYTE PTR [eax+esi*1-0x1f],0x0
4668c6:jmp    0x4669e6
4668cb:mov    al,ds:0x46bc40
4668d0:cmp    al,BYTE PTR ds:0x46be06
4668d6:je     0x4668e6
4668d8:cmp    BYTE PTR ds:0x46be06,0x0
4668df:je     0x4668e6
4668e1:call   0x466678
4668e6:xor    eax,eax
4668e8:mov    al,ds:0x46bc40
4668ed:cmp    eax,0x6
4668f0:jbe    0x4668f7
4668f2:call   0x403900
4668f7:mov    ds:0x46be06,al
4668fc:xor    eax,eax
4668fe:mov    al,BYTE PTR [esp]
466901:dec    eax
466902:cmp    eax,0x1d
466905:jbe    0x46690c
466907:call   0x403900
46690c:inc    eax
46690d:xor    edx,edx
46690f:mov    dl,bl
466911:dec    edx
466912:cmp    edx,0xe
466915:jbe    0x46691c
466917:call   0x403900
46691c:inc    edx
46691d:imul   edx,edx,0xf
466920:jno    0x466927
466922:call   0x403908
466927:lea    edx,[edx*2+0x46bc44]
46692e:mov    BYTE PTR [edx+eax*1-0x1f],0x1
466933:jmp    0x4669e6
466938:xor    eax,eax
46693a:mov    al,BYTE PTR [esp]
46693d:dec    eax
46693e:cmp    eax,0x1d
466941:jbe    0x466948
466943:call   0x403900
466948:inc    eax
466949:xor    eax,eax
46694b:mov    al,bl
46694d:dec    eax
46694e:cmp    eax,0xe
466951:jbe    0x466958
466953:call   0x403900
466958:inc    eax
466959:lea    eax,[edi*2+0x46bc44]
466960:mov    BYTE PTR [eax+esi*1-0x1f],0x2
466965:jmp    0x4669e6
466967:call   0x466708
46696c:xor    eax,eax
46696e:mov    al,BYTE PTR [esp]
466971:dec    eax
466972:cmp    eax,0x1d
466975:jbe    0x46697c
466977:call   0x403900
46697c:inc    eax
46697d:xor    eax,eax
46697f:mov    al,bl
466981:dec    eax
466982:cmp    eax,0xe
466985:jbe    0x46698c
466987:call   0x403900
46698c:inc    eax
46698d:lea    eax,[edi*2+0x46bc44]
466994:xor    edx,edx
466996:mov    dl,BYTE PTR ds:0x46bc40
46699c:sub    edx,0x5
46699f:jno    0x4669a6
4669a1:call   0x403908
4669a6:cmp    edx,0xff
4669ac:jbe    0x4669b3
4669ae:call   0x403900
4669b3:mov    BYTE PTR [eax+esi*1-0x1f],dl
4669b7:jmp    0x4669e6
4669b9:xor    eax,eax
4669bb:mov    al,BYTE PTR [esp]
4669be:dec    eax
4669bf:cmp    eax,0x1d
4669c2:jbe    0x4669c9
4669c4:call   0x403900
4669c9:inc    eax
4669ca:xor    eax,eax
4669cc:mov    al,bl
4669ce:dec    eax
4669cf:cmp    eax,0xe
4669d2:jbe    0x4669d9
4669d4:call   0x403900
4669d9:inc    eax
4669da:lea    eax,[edi*2+0x46bc44]
4669e1:mov    BYTE PTR [eax+esi*1-0x1f],0x7
4669e6:pop    edx
4669e7:pop    edi
4669e8:pop    esi
4669e9:pop    ebx
4669ea:ret
4669eb:nop
4669ec:call   0x45d500
4669f1:ret
4669f2:mov    eax,eax
4669f4:call   0x45d500
4669f9:ret
4669fa:mov    eax,eax
4669fc:call   0x466094
466a01:ret
466a02:mov    eax,eax
466a04:mov    BYTE PTR ds:0x46bc40,0x1
466a0b:mov    edx,0x466a24
466a10:mov    eax,DWORD PTR [eax+0x3a4]
466a16:call   0x441348
466a1b:ret
466a1c:(bad)
466a1d:(bad)
466a1e:(bad)
466a1f:inc    DWORD PTR ds:0x5a000000
466a25:gs out dx,eax
466a27:and    BYTE PTR [ecx],dh
466a29:add    BYTE PTR [eax],al
466a2b:add    dh,al
466a2d:add    eax,0x46bc40
466a32:add    bh,BYTE PTR [edx+0x466a4c]
466a38:mov    eax,DWORD PTR [eax+0x3a4]
466a3e:call   0x441348
466a43:ret
466a44:(bad)
466a45:(bad)
466a46:(bad)
466a47:inc    DWORD PTR ds:0x5a000000
466a4d:gs out dx,eax
466a4f:and    BYTE PTR [edx],dh
466a51:add    BYTE PTR [eax],al
466a53:add    dh,al
466a55:add    eax,0x46bc40
466a5a:add    edi,DWORD PTR [edx+0x466a74]
466a60:mov    eax,DWORD PTR [eax+0x3a4]
466a66:call   0x441348
466a6b:ret
466a6c:(bad)
466a6d:(bad)
466a6e:(bad)
466a6f:inc    DWORD PTR ds:0x5a000000
466a75:gs out dx,eax
466a77:and    BYTE PTR [ebx],dh
466a79:add    BYTE PTR [eax],al
466a7b:add    dh,al
466a7d:add    eax,0x46bc40
466a82:add    al,0xba
466a84:pushf
466a85:push   0x46
466a87:add    BYTE PTR [ebx+0x3a480],cl
466a8d:add    al,ch
466a8f:mov    ch,0xa8
466a91:std
466a92:inc    ebx
466a94:(bad)
466a95:(bad)
466a96:(bad)
466a97:inc    DWORD PTR ds:0x5a000000
466a9d:gs out dx,eax
466a9f:and    BYTE PTR [eax+eax*1],dh
466aa2:add    BYTE PTR [eax],al
466aa4:mov    BYTE PTR ds:0x46bc40,0x7
466aab:mov    edx,0x466ac4
466ab0:mov    eax,DWORD PTR [eax+0x3a4]
466ab6:call   0x441348
466abb:ret
466abc:(bad)
466abd:(bad)
466abe:(bad)
466abf:inc    DWORD PTR [edi]
466ac1:add    BYTE PTR [eax],al
466ac3:add    BYTE PTR [ebx+0x75],cl
466ac6:ins    BYTE PTR es:[edi],dx
466ac7:imul   ebp,eax,0xc600616b
466acd:add    eax,0x46bc40
466ad2:or     BYTE PTR [edx+0x466aec],bh
466ad8:mov    eax,DWORD PTR [eax+0x3a4]
466ade:call   0x441348
466ae3:ret
466ae4:(bad)
466ae5:(bad)
466ae6:(bad)
466ae7:dec    DWORD PTR [eax]
466ae9:add    BYTE PTR [eax],al
466aeb:add    BYTE PTR [eax+0x61],dl
466aee:arpl   WORD PTR [ebp+0x61],ebp
466af1:outs   dx,BYTE PTR ds:[esi]
466af2:and    BYTE PTR [ecx],dh
466af4:add    BYTE PTR [eax],al
466af6:add    BYTE PTR [eax],al
466af8:mov    BYTE PTR ds:0x46bc40,0x9
466aff:mov    edx,0x466b18
466b04:mov    eax,DWORD PTR [eax+0x3a4]
466b0a:call   0x441348
466b0f:ret
466b10:(bad)
466b11:(bad)
466b12:(bad)
466b13:dec    DWORD PTR [eax]
466b15:add    BYTE PTR [eax],al
466b17:add    BYTE PTR [eax+0x61],dl
466b1a:arpl   WORD PTR [ebp+0x61],ebp
466b1d:outs   dx,BYTE PTR ds:[esi]
466b1e:and    BYTE PTR [edx],dh
466b20:add    BYTE PTR [eax],al
466b22:add    BYTE PTR [eax],al
466b24:mov    BYTE PTR ds:0x46bc40,0xa
466b2b:mov    edx,0x466b44
466b30:mov    eax,DWORD PTR [eax+0x3a4]
466b36:call   0x441348
466b3b:ret
466b3c:(bad)
466b3d:(bad)
466b3e:(bad)
466b3f:dec    DWORD PTR [eax]
466b41:add    BYTE PTR [eax],al
466b43:add    BYTE PTR [eax+0x61],dl
466b46:arpl   WORD PTR [ebp+0x61],ebp
466b49:outs   dx,BYTE PTR ds:[esi]
466b4a:and    BYTE PTR [ebx],dh
466b4c:add    BYTE PTR [eax],al
466b4e:add    BYTE PTR [eax],al
466b50:mov    BYTE PTR ds:0x46bc40,0xb
466b57:mov    edx,0x466b70
466b5c:mov    eax,DWORD PTR [eax+0x3a4]
466b62:call   0x441348
466b67:ret
466b68:(bad)
466b69:(bad)
466b6a:(bad)
466b6b:dec    DWORD PTR [eax]
466b6d:add    BYTE PTR [eax],al
466b6f:add    BYTE PTR [eax+0x61],dl
466b72:arpl   WORD PTR [ebp+0x61],ebp
466b75:outs   dx,BYTE PTR ds:[esi]
466b76:and    BYTE PTR [eax+eax*1],dh
466b79:add    BYTE PTR [eax],al
466b7b:add    dh,al
466b7d:add    eax,0x46bc40
466b82:or     al,0xba
466b84:pushf
466b85:imul   eax,DWORD PTR [esi+0x0],0xffffff8b
466b89:and    BYTE PTR [ebx+eax*1-0x4a180000],0xa7
466b90:
466b91:std
466b92:inc    ebx
466b94:(bad)
466b95:(bad)
466b96:(bad)
466b97:dec    DWORD PTR [eax]
466b99:add    BYTE PTR [eax],al
466b9b:add    BYTE PTR [esi+0x65],cl
466b9e:jo     0x466b98
466ba0:in     eax,dx
466ba1:je     0x466c08
466ba3:ins    BYTE PTR es:[edi],dx
466ba4:add    BYTE PTR [eax],al
466ba6:add    BYTE PTR [eax],al
466ba8:mov    BYTE PTR ds:0x46bc40,0x0
466baf:mov    edx,0x466bc8
466bb4:mov    eax,DWORD PTR [eax+0x3a4]
466bba:call   0x441348
466bbf:ret
466bc0:(bad)
466bc1:(bad)
466bc2:(bad)
466bc3:inc    DWORD PTR [eax+eax*1]
466bc6:add    BYTE PTR [eax],al
466bc8:inc    edi
466bc9:jne    0x466c38
466bcb:popa
466bcc:add    BYTE PTR [eax],al
466bce:add    BYTE PTR [eax],al
466bd0:push   ebp
466bd1:mov    ebp,esp
466bd3:add    esp,0xfffffd14
466bd9:push   ebx
466bda:push   esi
466bdb:push   edi
466bdc:xor    eax,eax
466bde:mov    DWORD PTR [ebp-0x2ec],eax
466be4:mov    DWORD PTR [ebp-0x2e8],eax
466bea:mov    DWORD PTR [ebp-0x2e4],eax
466bf0:mov    DWORD PTR [ebp-0x1e0],eax
466bf6:mov    DWORD PTR [ebp-0x1dc],eax
466bfc:mov    edi,0x46bc44
466c01:xor    eax,eax
466c03:push   ebp
466c04:push   0x46750d
466c09:push   DWORD PTR fs:[eax]
466c0c:mov    DWORD PTR fs:[eax],esp
466c0f:mov    BYTE PTR [ebp-0x4],0x1
466c13:xor    eax,eax
466c15:mov    BYTE PTR [ebp-0x3],0x0
466c19:mov    BYTE PTR [ebp-0x1],0xf
466c1d:mov    DWORD PTR [ebp-0xc],edi
466c20:mov    bl,0x1e
466c22:mov    edx,DWORD PTR [ebp-0xc]
466c25:mov    esi,edx
466c27:mov    dl,BYTE PTR [esi]
466c29:add    dl,0xfd
466c2c:sub    dl,0x4
466c2f:jae    0x466c3c
466c31:add    BYTE PTR [ebp-0x3],0x1
466c35:jae    0x466c3c
466c37:call   0x403908
466c3c:inc    esi
466c3d:dec    bl
466c3f:jne    0x466c27
466c41:add    DWORD PTR [ebp-0xc],0x1e
466c45:dec    BYTE PTR [ebp-0x1]
466c48:jne    0x466c20
466c4a:cmp    BYTE PTR [ebp-0x3],0x4
466c4e:jae    0x466c54
466c50:mov    BYTE PTR [ebp-0x4],0x0
466c54:cmp    BYTE PTR [ebp-0x4],0x0
466c58:je     0x466c86
466c5a:mov    BYTE PTR [ebp-0x1],0xf
466c5e:mov    esi,edi
466c60:test   al,al
466c62:jne    0x466c7e
466c64:mov    bl,0x1e
466c66:mov    edx,esi
466c68:cmp    BYTE PTR [edx],0x2
466c6b:jne    0x466c71
466c6d:mov    al,0x1
466c6f:jmp    0x466c76
466c71:inc    edx
466c72:dec    bl
466c74:jne    0x466c68
466c76:add    esi,0x1e
466c79:dec    BYTE PTR [ebp-0x1]
466c7c:jne    0x466c60
466c7e:test   al,al
466c80:jne    0x466c86
466c82:mov    BYTE PTR [ebp-0x4],0x0
466c86:cmp    BYTE PTR [ebp-0x4],0x0
466c8a:je     0x4674c8
466c90:xor    ecx,ecx
466c92:push   ebp
466c93:push   0x4674a5
466c98:push   DWORD PTR fs:[ecx]
466c9b:mov    DWORD PTR fs:[ecx],esp
466c9e:mov    edx,DWORD PTR ds:0x46be4c
466ca4:lea    eax,[ebp-0x1d8]
466caa:call   0x402c88
466caf:lea    eax,[ebp-0x1d8]
466cb5:call   0x402a24
466cba:call   0x40287c
466cbf:mov    edx,0x467528
466cc4:lea    eax,[ebp-0x1d8]
466cca:call   0x404df4
466ccf:call   0x403428
466cd4:call   0x40287c
466cd9:mov    eax,ds:0x46bc3c
466cde:mov    eax,DWORD PTR [eax+0x3c8]
466ce4:cmp    DWORD PTR [eax+0x218],0x1
466ceb:jne    0x466cf6
466ced:mov    BYTE PTR ds:0x46be0c,0x0
466cf4:jmp    0x466d54
466cf6:lea    edx,[ebp-0x1dc]
466cfc:mov    eax,ds:0x46bc3c
466d01:mov    eax,DWORD PTR [eax+0x404]
466d07:call   0x4639cc
466d0c:mov    eax,DWORD PTR [ebp-0x1dc]
466d12:call   0x4087c0
466d17:test   eax,eax
466d19:jle    0x466d4d
466d1b:lea    edx,[ebp-0x1e0]
466d21:mov    eax,ds:0x46bc3c
466d26:mov    eax,DWORD PTR [eax+0x404]
466d2c:call   0x4639cc
466d31:mov    eax,DWORD PTR [ebp-0x1e0]
466d37:call   0x4087c0
466d3c:cmp    eax,0x64
466d3f:jbe    0x466d46
466d41:call   0x403900
466d46:mov    ds:0x46be0c,al
466d4b:jmp    0x466d54
466d4d:mov    BYTE PTR ds:0x46be0c,0x15
466d54:mov    edx,0x467564
466d59:lea    eax,[ebp-0x1d8]
466d5f:call   0x404df4
466d64:xor    edx,edx
466d66:mov    dl,BYTE PTR ds:0x46be0c
466d6c:call   0x4033ec
466d71:call   0x403428
466d76:call   0x40287c
466d7b:mov    edx,0x467570
466d80:lea    eax,[ebp-0x1d8]
466d86:call   0x404df4
466d8b:call   0x403428
466d90:call   0x40287c
466d95:lea    edx,[ebp-0x2e4]
466d9b:mov    eax,ds:0x46bc3c
466da0:mov    eax,DWORD PTR [eax+0x3c4]
466da6:call   0x441318
466dab:mov    edx,DWORD PTR [ebp-0x2e4]
466db1:lea    eax,[ebp-0x2e0]
466db7:mov    ecx,0xff
466dbc:call   0x4049b4
466dc1:lea    edx,[ebp-0x2e0]
466dc7:mov    eax,0x46be10
466dcc:mov    cl,0x32
466dce:call   0x402de4
466dd3:mov    edx,0x467588
466dd8:lea    eax,[ebp-0x1d8]
466dde:call   0x404df4
466de3:mov    edx,0x46be10
466de8:call   0x4033f4
466ded:call   0x403428
466df2:call   0x40287c
466df7:mov    edx,0x467594
466dfc:lea    eax,[ebp-0x1d8]
466e02:call   0x404df4
466e07:call   0x403428
466e0c:call   0x40287c
466e11:mov    BYTE PTR ds:0x46be4b,0x0
466e18:mov    BYTE PTR [ebp-0x3],0x0
466e1c:mov    BYTE PTR [ebp-0x1],0xf
466e20:mov    eax,edi
466e22:add    BYTE PTR [ebp-0x3],0x1
466e26:jae    0x466e2d
466e28:call   0x403908
466e2d:mov    bl,0x1e
466e2f:mov    edx,eax
466e31:cmp    BYTE PTR [edx],0x0
466e34:jbe    0x466e41
466e36:mov    dl,BYTE PTR [ebp-0x3]
466e39:mov    BYTE PTR ds:0x46be4b,dl
466e3f:jmp    0x466e46
466e41:inc    edx
466e42:dec    bl
466e44:jne    0x466e31
466e46:add    eax,0x1e
466e49:dec    BYTE PTR [ebp-0x1]
466e4c:jne    0x466e22
466e4e:mov    BYTE PTR ds:0x46be4a,0x0
466e55:mov    BYTE PTR [ebp-0x3],0x0
466e59:mov    BYTE PTR [ebp-0x1],0x1e
466e5d:mov    eax,edi
466e5f:add    BYTE PTR [ebp-0x3],0x1
466e63:jae    0x466e6a
466e65:call   0x403908
466e6a:mov    bl,0xf
466e6c:mov    edx,eax
466e6e:cmp    BYTE PTR [edx],0x0
466e71:jbe    0x466e7e
466e73:mov    dl,BYTE PTR [ebp-0x3]
466e76:mov    BYTE PTR ds:0x46be4a,dl
466e7c:jmp    0x466e85
466e7e:add    edx,0x1e
466e81:dec    bl
466e83:jne    0x466e6e
466e85:inc    eax
466e86:dec    BYTE PTR [ebp-0x1]
466e89:jne    0x466e5f
466e8b:mov    edx,0x4675b4
466e90:lea    eax,[ebp-0x1d8]
466e96:call   0x404df4
466e9b:xor    edx,edx
466e9d:mov    dl,BYTE PTR ds:0x46be4b
466ea3:call   0x4033ec
466ea8:mov    dl,0x20
466eaa:call   0x403370
466eaf:xor    edx,edx
466eb1:mov    dl,BYTE PTR ds:0x46be4a
466eb7:call   0x4033ec
466ebc:call   0x403428
466ec1:call   0x40287c
466ec6:mov    edx,0x4675c0
466ecb:lea    eax,[ebp-0x1d8]
466ed1:call   0x404df4
466ed6:call   0x403428
466edb:call   0x40287c
466ee0:mov    al,ds:0x46be4b
466ee5:test   al,al
466ee7:jbe    0x466fdd
466eed:mov    BYTE PTR [ebp-0x5],al
466ef0:mov    BYTE PTR [ebp-0x1],0x1
466ef4:mov    dl,0x70
466ef6:lea    eax,[ebp-0x1d8]
466efc:call   0x403370
466f01:call   0x402d44
466f06:call   0x40287c
466f0b:mov    al,ds:0x46be4a
466f10:test   al,al
466f12:jbe    0x466fc1
466f18:mov    BYTE PTR [ebp-0x6],al
466f1b:mov    bl,0x1
466f1d:xor    eax,eax
466f1f:mov    al,bl
466f21:dec    eax
466f22:cmp    eax,0x1d
466f25:jbe    0x466f2c
466f27:call   0x403900
466f2c:inc    eax
466f2d:xor    edx,edx
466f2f:mov    dl,BYTE PTR [ebp-0x1]
466f32:dec    edx
466f33:cmp    edx,0xe
466f36:jbe    0x466f3d
466f38:call   0x403900
466f3d:inc    edx
466f3e:imul   esi,edx,0xf
466f41:jno    0x466f48
466f43:call   0x403908
466f48:lea    edx,[edi+esi*2]
466f4b:cmp    BYTE PTR [edx+eax*1-0x1f],0x2
466f50:ja     0x466f99
466f52:mov    dl,0x20
466f54:lea    eax,[ebp-0x1d8]
466f5a:call   0x403370
466f5f:xor    edx,edx
466f61:mov    dl,bl
466f63:dec    edx
466f64:cmp    edx,0x1d
466f67:jbe    0x466f6e
466f69:call   0x403900
466f6e:inc    edx
466f6f:xor    ecx,ecx
466f71:mov    cl,BYTE PTR [ebp-0x1]
466f74:dec    ecx
466f75:cmp    ecx,0xe
466f78:jbe    0x466f7f
466f7a:call   0x403900
466f7f:inc    ecx
466f80:lea    ecx,[edi+esi*2]
466f83:movzx  edx,BYTE PTR [ecx+edx*1-0x1f]
466f88:call   0x4033ec
466f8d:call   0x402d44
466f92:call   0x40287c
466f97:jmp    0x466fb7
466f99:mov    dl,0x20
466f9b:lea    eax,[ebp-0x1d8]
466fa1:call   0x403370
466fa6:xor    edx,edx
466fa8:call   0x4033ec
466fad:call   0x402d44
466fb2:call   0x40287c
466fb7:inc    ebx
466fb8:dec    BYTE PTR [ebp-0x6]
466fbb:jne    0x466f1d
466fc1:lea    eax,[ebp-0x1d8]
466fc7:call   0x403428
466fcc:call   0x40287c
466fd1:inc    BYTE PTR [ebp-0x1]
466fd4:dec    BYTE PTR [ebp-0x5]
466fd7:jne    0x466ef4
466fdd:mov    edx,0x4675f8
466fe2:lea    eax,[ebp-0x1d8]
466fe8:call   0x404df4
466fed:call   0x403428
466ff2:call   0x40287c
466ff7:mov    BYTE PTR [ebp-0x1],0x1
466ffb:mov    dl,0x68
466ffd:lea    eax,[ebp-0x1d8]
467003:call   0x403370
467008:call   0x402d44
46700d:call   0x40287c
467012:xor    eax,eax
467014:mov    dl,BYTE PTR ds:0x46be4b
46701a:test   dl,dl
46701c:jbe    0x4670d5
467022:mov    BYTE PTR [ebp-0x5],dl
467025:mov    bl,0x1
467027:test   al,al
467029:jne    0x4670d5
46702f:mov    dl,BYTE PTR ds:0x46be4a
467035:test   dl,dl
467037:jbe    0x4670cb
46703d:mov    BYTE PTR [ebp-0x6],dl
467040:mov    BYTE PTR [ebp-0x2],0x1
467044:xor    edx,edx
467046:mov    dl,BYTE PTR [ebp-0x2]
467049:dec    edx
46704a:cmp    edx,0x1d
46704d:jbe    0x467054
46704f:call   0x403900
467054:inc    edx
467055:xor    ecx,ecx
467057:mov    cl,bl
467059:dec    ecx
46705a:cmp    ecx,0xe
46705d:jbe    0x467064
46705f:call   0x403900
467064:inc    ecx
467065:imul   ecx,ecx,0xf
467068:jno    0x46706f
46706a:call   0x403908
46706f:lea    ecx,[edi+ecx*2]
467072:movzx  edx,BYTE PTR [ecx+edx*1-0x1f]
467077:xor    ecx,ecx
467079:mov    cl,BYTE PTR [ebp-0x1]
46707c:add    ecx,0x2
46707f:jno    0x467086
467081:call   0x403908
467086:cmp    edx,ecx
467088:jne    0x4670bf
46708a:mov    dl,0x20
46708c:lea    eax,[ebp-0x1d8]
467092:call   0x403370
467097:xor    edx,edx
467099:mov    dl,bl
46709b:call   0x4033ec
4670a0:mov    dl,0x20
4670a2:call   0x403370
4670a7:xor    edx,edx
4670a9:mov    dl,BYTE PTR [ebp-0x2]
4670ac:call   0x4033ec
4670b1:call   0x403428
4670b6:call   0x40287c
4670bb:mov    al,0x1
4670bd:jmp    0x4670cb
4670bf:inc    BYTE PTR [ebp-0x2]
4670c2:dec    BYTE PTR [ebp-0x6]
4670c5:jne    0x467044
4670cb:inc    ebx
4670cc:dec    BYTE PTR [ebp-0x5]
4670cf:jne    0x467027
4670d5:inc    BYTE PTR [ebp-0x1]
4670d8:cmp    BYTE PTR [ebp-0x1],0x5
4670dc:jne    0x466ffb
4670e2:mov    edx,0x467620
4670e7:lea    eax,[ebp-0x1d8]
4670ed:call   0x404df4
4670f2:call   0x403428
4670f7:call   0x40287c
4670fc:mov    BYTE PTR [ebp-0x3],0x0
467100:mov    al,ds:0x46be4b
467105:test   al,al
467107:jbe    0x46716c
467109:mov    BYTE PTR [ebp-0x5],al
46710c:mov    BYTE PTR [ebp-0x1],0x1
467110:mov    al,ds:0x46be4a
467115:test   al,al
467117:jbe    0x467164
467119:mov    BYTE PTR [ebp-0x6],al
46711c:mov    bl,0x1
46711e:xor    eax,eax
467120:mov    al,bl
467122:dec    eax
467123:cmp    eax,0x1d
467126:jbe    0x46712d
467128:call   0x403900
46712d:inc    eax
46712e:xor    edx,edx
467130:mov    dl,BYTE PTR [ebp-0x1]
467133:dec    edx
467134:cmp    edx,0xe
467137:jbe    0x46713e
467139:call   0x403900
46713e:inc    edx
46713f:imul   edx,edx,0xf
467142:jno    0x467149
467144:call   0x403908
467149:lea    edx,[edi+edx*2]
46714c:cmp    BYTE PTR [edx+eax*1-0x1f],0x7
467151:jne    0x46715e
467153:add    BYTE PTR [ebp-0x3],0x1
467157:jae    0x46715e
467159:call   0x403908
46715e:inc    ebx
46715f:dec    BYTE PTR [ebp-0x6]
467162:jne    0x46711e
467164:inc    BYTE PTR [ebp-0x1]
467167:dec    BYTE PTR [ebp-0x5]
46716a:jne    0x467110
46716c:mov    edx,0x467650
467171:lea    eax,[ebp-0x1d8]
467177:call   0x404df4
46717c:xor    edx,edx
46717e:mov    dl,BYTE PTR [ebp-0x3]
467181:call   0x4033ec
467186:call   0x403428
46718b:call   0x40287c
467190:mov    al,ds:0x46be4b
467195:test   al,al
467197:jbe    0x46722d
46719d:mov    BYTE PTR [ebp-0x5],al
4671a0:mov    BYTE PTR [ebp-0x1],0x1
4671a4:mov    al,ds:0x46be4a
4671a9:test   al,al
4671ab:jbe    0x467221
4671ad:mov    BYTE PTR [ebp-0x6],al
4671b0:mov    bl,0x1
4671b2:xor    eax,eax
4671b4:mov    al,bl
4671b6:dec    eax
4671b7:cmp    eax,0x1d
4671ba:jbe    0x4671c1
4671bc:call   0x403900
4671c1:inc    eax
4671c2:xor    edx,edx
4671c4:mov    dl,BYTE PTR [ebp-0x1]
4671c7:dec    edx
4671c8:cmp    edx,0xe
4671cb:jbe    0x4671d2
4671cd:call   0x403900
4671d2:inc    edx
4671d3:imul   edx,edx,0xf
4671d6:jno    0x4671dd
4671d8:call   0x403908
4671dd:lea    edx,[edi+edx*2]
4671e0:cmp    BYTE PTR [edx+eax*1-0x1f],0x7
4671e5:jne    0x46721b
4671e7:mov    edx,0x467650
4671ec:lea    eax,[ebp-0x1d8]
4671f2:call   0x404df4
4671f7:xor    edx,edx
4671f9:mov    dl,BYTE PTR [ebp-0x1]
4671fc:call   0x4033ec
467201:mov    dl,0x20
467203:call   0x403370
467208:xor    edx,edx
46720a:mov    dl,bl
46720c:call   0x4033ec
467211:call   0x403428
467216:call   0x40287c
46721b:inc    ebx
46721c:dec    BYTE PTR [ebp-0x6]
46721f:jne    0x4671b2
467221:inc    BYTE PTR [ebp-0x1]
467224:dec    BYTE PTR [ebp-0x5]
467227:jne    0x4671a4
46722d:mov    edx,0x46765c
467232:lea    eax,[ebp-0x1d8]
467238:call   0x404df4
46723d:call   0x403428
467242:call   0x40287c
467247:lea    edx,[ebp-0x2e8]
46724d:mov    eax,ds:0x46bc3c
467252:mov    eax,DWORD PTR [eax+0x3bc]
467258:call   0x4639cc
46725d:mov    eax,DWORD PTR [ebp-0x2e8]
467263:call   0x4087c0
467268:dec    eax
467269:sub    eax,0x5
46726c:jae    0x4672a2
46726e:lea    edx,[ebp-0x2ec]
467274:mov    eax,ds:0x46bc3c
467279:mov    eax,DWORD PTR [eax+0x3bc]
46727f:call   0x4639cc
467284:mov    eax,DWORD PTR [ebp-0x2ec]
46728a:call   0x4087c0
46728f:dec    eax
467290:cmp    eax,0x4
467293:jbe    0x46729a
467295:call   0x403900
46729a:inc    eax
46729b:mov    ds:0x46be49,al
4672a0:jmp    0x4672a9
4672a2:mov    BYTE PTR ds:0x46be49,0x1
4672a9:mov    edx,0x46769c
4672ae:lea    eax,[ebp-0x1d8]
4672b4:call   0x404df4
4672b9:xor    edx,edx
4672bb:mov    dl,BYTE PTR ds:0x46be49
4672c1:call   0x4033ec
4672c6:call   0x403428
4672cb:call   0x40287c
4672d0:mov    edx,0x4676a8
4672d5:lea    eax,[ebp-0x1d8]
4672db:call   0x404df4
4672e0:call   0x403428
4672e5:call   0x40287c
4672ea:mov    edx,0x4676bc
4672ef:lea    eax,[ebp-0x1d8]
4672f5:call   0x404df4
4672fa:xor    edx,edx
4672fc:mov    dl,BYTE PTR ds:0x46be06
467302:call   0x4033ec
467307:call   0x403428
46730c:call   0x40287c
467311:mov    edx,0x4676c8
467316:lea    eax,[ebp-0x1d8]
46731c:call   0x404df4
467321:call   0x403428
467326:call   0x40287c
46732b:mov    dl,0x62
46732d:lea    eax,[ebp-0x1d8]
467333:call   0x403370
467338:call   0x402d44
46733d:call   0x40287c
467342:mov    BYTE PTR [ebp-0x1],0x1
467346:mov    ebx,0x46be44
46734b:xor    eax,eax
46734d:mov    al,BYTE PTR [ebp-0x1]
467350:cmp    eax,0x5
467353:ja     0x467421
467359:jmp    DWORD PTR [eax*4+0x467360]
467360:and    DWORD PTR [esi+eax*2+0x0],esi
467364:js     0x4673d9
467366:inc    esi
467367:add    BYTE PTR [edi-0x3fffb98d],bl
46736d:jae    0x4673b5
46736f:add    cl,ah
467371:jae    0x4673b9
467373:add    BYTE PTR [edx],al
467375:je     0x4673bd
467377:add    BYTE PTR [ecx+0x46bc3c],ah
46737d:mov    eax,DWORD PTR [eax+0x3dc]
467383:mov    edx,DWORD PTR [eax]
467385:call   DWORD PTR [edx+0xc8]
46738b:test   al,al
46738d:je     0x467397
46738f:mov    BYTE PTR [ebx],0x1
467392:jmp    0x467421
467397:mov    BYTE PTR [ebx],0x0
46739a:jmp    0x467421
46739f:mov    eax,ds:0x46bc3c
4673a4:mov    eax,DWORD PTR [eax+0x3e4]
4673aa:mov    edx,DWORD PTR [eax]
4673ac:call   DWORD PTR [edx+0xc8]
4673b2:test   al,al
4673b4:je     0x4673bb
4673b6:mov    BYTE PTR [ebx],0x1
4673b9:jmp    0x467421
4673bb:mov    BYTE PTR [ebx],0x0
4673be:jmp    0x467421
4673c0:mov    eax,ds:0x46bc3c
4673c5:mov    eax,DWORD PTR [eax+0x3ec]
4673cb:mov    edx,DWORD PTR [eax]
4673cd:call   DWORD PTR [edx+0xc8]
4673d3:test   al,al
4673d5:je     0x4673dc
4673d7:mov    BYTE PTR [ebx],0x1
4673da:jmp    0x467421
4673dc:mov    BYTE PTR [ebx],0x0
4673df:jmp    0x467421
4673e1:mov    eax,ds:0x46bc3c
4673e6:mov    eax,DWORD PTR [eax+0x3f4]
4673ec:mov    edx,DWORD PTR [eax]
4673ee:call   DWORD PTR [edx+0xc8]
4673f4:test   al,al
4673f6:je     0x4673fd
4673f8:mov    BYTE PTR [ebx],0x1
4673fb:jmp    0x467421
4673fd:mov    BYTE PTR [ebx],0x0
467400:jmp    0x467421
467402:mov    eax,ds:0x46bc3c
467407:mov    eax,DWORD PTR [eax+0x3fc]
46740d:mov    edx,DWORD PTR [eax]
46740f:call   DWORD PTR [edx+0xc8]
467415:test   al,al
467417:je     0x46741e
467419:mov    BYTE PTR [ebx],0x1
46741c:jmp    0x467421
46741e:mov    BYTE PTR [ebx],0x0
467421:inc    BYTE PTR [ebp-0x1]
467424:inc    ebx
467425:cmp    BYTE PTR [ebp-0x1],0x6
467429:jne    0x46734b
46742f:mov    BYTE PTR [ebp-0x1],0x5
467433:mov    ebx,0x46be44
467438:cmp    BYTE PTR [ebx],0x0
46743b:je     0x467460
46743d:mov    dl,0x20
46743f:lea    eax,[ebp-0x1d8]
467445:call   0x403370
46744a:mov    edx,0x1
46744f:call   0x4033ec
467454:call   0x402d44
467459:call   0x40287c
46745e:jmp    0x46747e
467460:mov    dl,0x20
467462:lea    eax,[ebp-0x1d8]
467468:call   0x403370
46746d:xor    edx,edx
46746f:call   0x4033ec
467474:call   0x402d44
467479:call   0x40287c
46747e:inc    ebx
46747f:dec    BYTE PTR [ebp-0x1]
467482:jne    0x467438
467484:lea    eax,[ebp-0x1d8]
46748a:call   0x402d50
46748f:call   0x40287c
467494:mov    BYTE PTR ds:0x46be51,0x0
46749b:xor    eax,eax
46749d:pop    edx
46749e:pop    ecx
46749f:pop    ecx
4674a0:mov    DWORD PTR fs:[eax],edx
4674a3:jmp    0x4674c8
4674a5:jmp    0x403e68
4674aa:push   0x0
4674ac:mov    cx,WORD PTR ds:0x467714
4674b3:mov    dl,0x1
4674b5:mov    eax,0x467720
4674ba:call   0x429b7c
4674bf:mov    BYTE PTR [ebp-0x4],0x0
4674c3:call   0x4041d0
4674c8:cmp    BYTE PTR [ebp-0x4],0x0
4674cc:je     0x4674d2
4674ce:mov    bl,0x1
4674d0:jmp    0x4674d4
4674d2:xor    ebx,ebx
4674d4:xor    eax,eax
4674d6:pop    edx
4674d7:pop    ecx
4674d8:pop    ecx
4674d9:mov    DWORD PTR fs:[eax],edx
4674dc:push   0x467514
4674e1:lea    eax,[ebp-0x2ec]
4674e7:mov    edx,0x2
4674ec:call   0x40473c
4674f1:lea    eax,[ebp-0x2e4]
4674f7:call   0x404718
4674fc:lea    eax,[ebp-0x1e0]
467502:mov    edx,0x2
467507:call   0x40473c
46750c:ret
46750d:jmp    0x40411c
467512:jmp    0x4674e1
467514:mov    eax,ebx
467516:pop    edi
467517:pop    esi
467518:pop    ebx
467519:mov    esp,ebp
46751b:pop    ebp
46751c:ret
46751d:add    BYTE PTR [eax],al
46751f:add    bh,bh
467521:(bad)
467522:(bad)
467523:push   DWORD PTR [edx]
467525:add    BYTE PTR [eax],al
467527:add    BYTE PTR [ebx+0x73],bh
46752a:imul   esp,DWORD PTR [edi+0x6e],0x72757461
467531:popa
467532:cmp    ah,BYTE PTR [eax]
467534:arpl   WORD PTR [ecx+0x73],ebp
467537:ins    BYTE PTR es:[edi],dx
467538:outs   dx,DWORD PTR ds:[esi]
467539:and    BYTE PTR [ebx+0x74],dh
46753c:popa
46753d:outs   dx,BYTE PTR ds:[esi]
46753e:fs popa
467540:jb     0x4675a6
467542:outs   dx,BYTE PTR ds:[esi]
467543:imul   ebp,DWORD PTR [eax+0x6f],0x76656c20
46754a:gs ins BYTE PTR es:[edi],dx
46754c:jne    0x46756e
46754e:sub    BYTE PTR [ebp+0x20],dh
467551:ins    DWORD PTR es:[edi],dx
467552:popa
467553:jo     0x4675ce
467555:and    BYTE PTR [eax],dh
467557:sub    DWORD PTR [eax],esp
467559:jge    0x46755b
46755b:add    bh,bh
46755d:(bad)
46755e:(bad)
46755f:inc    DWORD PTR [edx]
467561:add    BYTE PTR [eax],al
467563:add    BYTE PTR [ebx+0x20],dh
467566:add    BYTE PTR [eax],al
467568:(bad)
467569:(bad)
46756a:(bad)
46756b:dec    DWORD PTR [esi]
46756d:add    BYTE PTR [eax],al
46756f:add    BYTE PTR [ebx+0x6a],bh
467572:ins    DWORD PTR es:[edi],dx
467573:outs   dx,BYTE PTR gs:[esi]
467575:outs   dx,DWORD PTR ds:[esi]
467576:and    BYTE PTR [ebp+eiz*2+0x76],ch
46757a:gs ins BYTE PTR es:[edi],dx
46757c:jne    0x4675fb
46757e:add    BYTE PTR [eax],al
467580:(bad)
467581:(bad)
467582:(bad)
467583:inc    DWORD PTR [edx]
467585:add    BYTE PTR [eax],al
467587:add    BYTE PTR [edx+0x20],ch
46758a:add    BYTE PTR [eax],al
46758c:(bad)
46758d:(bad)
46758e:(bad)
46758f:call   DWORD PTR [esi]
467591:add    BYTE PTR [eax],al
467593:add    BYTE PTR [ebx+0x72],bh
467596:outs   dx,DWORD PTR ds:[esi]
467597:jp     0x467606
467599:gs jb  0x467615
46759c:and    BYTE PTR [eax+0x65],ch
46759f:jb     0x46760f
4675a1:imul   ebp,DWORD PTR [eax+0x6f],0x6c6f7020
4675a8:gs jge 0x4675ab
4675ab:add    bh,bh
4675ad:(bad)
4675ae:(bad)
4675af:inc    DWORD PTR [edx]
4675b1:add    BYTE PTR [eax],al
4675b3:add    BYTE PTR [edx+0x20],dh
4675b6:add    BYTE PTR [eax],al
4675b8:(bad)
4675b9:(bad)
4675ba:(bad)
4675bb:jmp    FWORD PTR [edi]
4675bd:add    BYTE PTR [eax],al
4675bf:add    BYTE PTR [ebx+0x68],bh
4675c2:gs jb  0x467633
4675c5:imul   esp,DWORD PTR [eax],0x6e616c70
4675cb:sub    al,0x20
4675cd:xor    BYTE PTR ds:0x7a617270,ch
4675d3:outs   dx,BYTE PTR fs:[esi]
4675d5:and    BYTE PTR gs:[eax+0x6f],dh
4675d9:ins    BYTE PTR es:[edi],dx
4675da:cmp    esp,DWORD PTR gs:[eax]
4675dd:xor    DWORD PTR ds:0x3b64657a,ebp
4675e3:and    BYTE PTR [edx],dh
4675e5:sub    eax,0x696c756b
4675ea:arpl   WORD PTR [ebx+0x61],ebp
4675ed:cmp    edi,DWORD PTR [ebp+0x0]
4675f0:(bad)
4675f1:(bad)
4675f2:(bad)
4675f3:call   FWORD PTR [esi]
4675f5:add    BYTE PTR [eax],al
4675f7:add    BYTE PTR [ebx+0x73],bh
4675fa:outs   dx,DWORD PTR ds:[esi]
4675fb:jne    0x46766f
4675fd:popa
4675fe:outs   dx,BYTE PTR fs:[esi]
467600:imul   esp,DWORD PTR [ebx+0x65],0x6f727020
467607:and    BYTE PTR [eax+eiz*1],dh
46760a:ins    DWORD PTR es:[edi],dx
46760b:outs   dx,DWORD PTR ds:[esi]
46760c:jp     0x46767c
46760e:and    BYTE PTR gs:[eax+0x72],ch
467612:popa
467613:arpl   WORD PTR [ebp+0x7d],esp
467616:add    BYTE PTR [eax],al
467618:(bad)
467619:(bad)
46761a:(bad)
46761b:jmp    DWORD PTR [eax+eax*1]
46761e:add    BYTE PTR [eax],al
467620:jnp    0x467692
467622:outs   dx,DWORD PTR ds:[esi]
467623:arpl   WORD PTR [ebp+0x74],esp
467626:and    BYTE PTR [esi+0x65],ch
467629:jo     0x46769d
46762b:popa
46762c:je     0x467693
46762e:ins    BYTE PTR es:[edi],dx
46762f:and    BYTE PTR [ecx+0x20],ah
467632:push   0x65
467634:push   0x69
467636:arpl   WORD PTR [eax+0x20],ebp
467639:jae    0x4676aa
46763b:jne    0x4676af
46763d:popa
46763e:outs   dx,BYTE PTR fs:[esi]
467640:imul   esp,DWORD PTR [ebx+0x65],0x7d
467647:add    bh,bh
467649:(bad)
46764a:(bad)
46764b:inc    DWORD PTR [edx]
46764d:add    BYTE PTR [eax],al
46764f:add    BYTE PTR [esi+0x20],ch
467652:add    BYTE PTR [eax],al
467654:(bad)
467655:(bad)
467656:(bad)
467657:push   DWORD PTR ds:0x7b000000
46765d:popa
46765e:addr16 jb 0x4676c6
467661:jae    0x4676cc
467663:jbe    0x4676ce
467665:je     0x4676c8
467667:and    BYTE PTR [esi+0x65],ch
46766a:jo     0x4676de
46766c:popa
46766d:je     0x4676d4
46766f:ins    BYTE PTR es:[edi],dx
467670:and    BYTE PTR [eax],ch
467672:xor    DWORD PTR ds:0x202c2935,ebp
467678:outs   dx,BYTE PTR ds:[esi]
467679:gs push 0x76
46767c:jns    0x4676f1
46767e:jae    0x4676e9
467680:and    BYTE PTR [ecx+0x67],ah
467683:jb     0x4676ea
467685:jae    0x4676f0
467687:jbe    0x4676f2
467689:je     0x4676ec
46768b:and    BYTE PTR [edx+0x65],ch
46768e:and    BYTE PTR ds:0x7d,dh
467694:(bad)
467695:(bad)
467696:(bad)
467697:inc    DWORD PTR [edx]
467699:add    BYTE PTR [eax],al
46769b:add    BYTE PTR [ecx+0x20],ah
46769e:add    BYTE PTR [eax],al
4676a0:(bad)
4676a1:(bad)
4676a2:(bad)
4676a3:dec    DWORD PTR [ecx]
4676a5:add    BYTE PTR [eax],al
4676a7:add    BYTE PTR [ebx+0x74],bh
4676aa:jns    0x46771c
4676ac:and    BYTE PTR [edx+0x64],bh
4676af:imul   edi,DWORD PTR [ebp+0x0],0xffff0000
4676b6:(bad)
4676b7:inc    DWORD PTR [edx]
4676b9:add    BYTE PTR [eax],al
4676bb:add    BYTE PTR [edx+0x20],bh
4676be:add    BYTE PTR [eax],al
4676c0:(bad)
4676c1:(bad)
4676c2:(bad)
4676c3:dec    DWORD PTR [eax+0x0]
4676c6:add    BYTE PTR [eax],al
4676c8:jnp    0x467740
4676ca:jns    0x46773f
4676cc:imul   edi,DWORD PTR [ecx+0x74],0x20
4676d0:bound  ebp,QWORD PTR [edi+0x6e]
4676d3:jne    0x467748
4676d5:jne    0x467711
4676d7:and    BYTE PTR [eax+0x6f],dh
4676da:jp     0x467745
4676dc:jb     0x46773f
4676de:outs   dx,BYTE PTR ds:[esi]
4676df:imul   esp,DWORD PTR [eax],0x7270656e
4676e5:cs sub al,0x20
4676e8:jp     0x46775a
4676ea:outs   dx,DWORD PTR ds:[esi]
4676eb:ins    DWORD PTR es:[edi],dx
4676ec:popa
4676ed:ins    BYTE PTR es:[edi],dx
4676ee:outs   dx,BYTE PTR gs:[esi]
4676f0:imul   ebp,DWORD PTR [eax+eiz*1],0x6976656e
4676f7:imul   esi,DWORD PTR fs:[ebp+eiz*2+0x6c],0x74736f6e
4676fe:
467700:sub    al,0x20
467702:sub    edi,DWORD PTR [edx+0x69]
467705:jbe    0x467776
467707:je     0x467735
467709:and    BYTE PTR [ebx],ch
46770b:bound  ebp,QWORD PTR [edi+0x64]
46770e:jns    0x46778d
467710:add    BYTE PTR [eax],al
467712:add    BYTE PTR [eax],al
467714:add    al,0x0
467716:add    BYTE PTR [eax],al
467718:(bad)
467719:(bad)
46771a:(bad)
46771b:call   FWORD PTR [ebx]
46771d:add    BYTE PTR [eax],al
46771f:add    BYTE PTR [ebx+0x68],al
467722:jns    0x467786
467724:popa
467725:and    BYTE PTR [eax-0x8],dh
467728:imul   esp,DWORD PTR [eax],0xe16c6b75
46772e:fs loope 0x46779f
467731:in     eax,dx
467732:and    BYTE PTR [ebx+0x6f],dh
467735:jne    0x467799
467737:outs   dx,DWORD PTR ds:[esi]
467738:jb     0x4677af
46773a:and    DWORD PTR [eax],eax
46773c:push   ebp
46773d:mov    ebp,esp
46773f:push   0x0
467741:push   0x0
467743:push   ebx
467744:mov    ebx,eax
467746:xor    eax,eax
467748:push   ebp
467749:push   0x4677fc
46774e:push   DWORD PTR fs:[eax]
467751:mov    DWORD PTR fs:[eax],esp
467754:mov    eax,ds:0x46bc3c
467759:mov    eax,DWORD PTR [eax+0x324]
46775f:add    eax,0x78
467762:mov    edx,DWORD PTR ds:0x46be4c
467768:call   0x40476c
46776d:mov    eax,DWORD PTR [ebx+0x324]
467773:mov    edx,DWORD PTR [eax]
467775:call   DWORD PTR [edx+0x3c]
467778:test   al,al
46777a:je     0x4677de
46777c:lea    edx,[ebp-0x4]
46777f:mov    eax,DWORD PTR [ebx+0x324]
467785:call   0x428e28
46778a:mov    edx,DWORD PTR [ebp-0x4]
46778d:mov    eax,0x46be4c
467792:call   0x40476c
467797:lea    eax,[ebp-0x8]
46779a:mov    ecx,DWORD PTR ds:0x46be4c
4677a0:mov    edx,0x467810
4677a5:call   0x404a24
4677aa:mov    edx,DWORD PTR [ebp-0x8]
4677ad:mov    eax,ds:0x46bc3c
4677b2:call   0x441348
4677b7:call   0x466bd0
4677bc:test   al,al
4677be:je     0x4677c9
4677c0:mov    BYTE PTR ds:0x46be50,0x1
4677c7:jmp    0x4677de
4677c9:push   0x0
4677cb:mov    cx,WORD PTR ds:0x467824
4677d2:xor    edx,edx
4677d4:mov    eax,0x467830
4677d9:call   0x429b7c
4677de:xor    eax,eax
4677e0:pop    edx
4677e1:pop    ecx
4677e2:pop    ecx
4677e3:mov    DWORD PTR fs:[eax],edx
4677e6:push   0x467803
4677eb:lea    eax,[ebp-0x8]
4677ee:call   0x404718
4677f3:lea    eax,[ebp-0x4]
4677f6:call   0x404718
4677fb:ret
4677fc:jmp    0x40411c
467801:jmp    0x4677eb
467803:pop    ebx
467804:pop    ecx
467805:pop    ecx
467806:pop    ebp
467807:ret
467808:(bad)
467809:(bad)
46780a:(bad)
46780b:call   DWORD PTR [eax]
46780d:add    BYTE PTR [eax],al
46780f:add    BYTE PTR [eax+0x61],dl
467812:arpl   WORD PTR [ebp+0x61],ebp
467815:outs   dx,BYTE PTR ds:[esi]
467816:and    BYTE PTR [ebp+0x64],al
467819:imul   esi,DWORD PTR [edi+ebp*2+0x72],0x202d20
467820:
467821:add    BYTE PTR [eax],al
467823:add    BYTE PTR [eax+eax*1],al
467826:add    BYTE PTR [eax],al
467828:(bad)
467829:(bad)
46782a:(bad)
46782b:jmp    FWORD PTR [edx+0x0]
46782e:add    BYTE PTR [eax],al
467830:push   ebx
467831:outs   dx,DWORD PTR ds:[esi]
467832:jne    0x467896
467834:outs   dx,DWORD PTR ds:[esi]
467835:jb     0x467857
467837:outs   dx,BYTE PTR ds:[esi]
467838:gs ins BYTE PTR es:[edi],dx
46783a:jp     0x4678a1
46783c:and    BYTE PTR [ebp+0x6c],dh
46783f:outs   dx,DWORD PTR ds:[esi]
467840:sahf
467841:imul   esi,DWORD PTR [esp+ebp*1+0x20],0x656c2076
467848:
467849:jbe    0x4678b0
46784b:ins    BYTE PTR es:[edi],dx
46784c:jne    0x46786e
46784e:outs   dx,BYTE PTR ds:[esi]
46784f:outs   dx,BYTE PTR gs:[esi]
467851:in     eax,dx
467852:and    BYTE PTR [ecx+0x6e],ah
467855:imul   esp,DWORD PTR [eax],0x6e64656a
46785b:popa
46785c:and    BYTE PTR [ebx+0x75],ch
46785f:ins    BYTE PTR es:[edi],dx
467860:imul   ebp,eax,0x202c616b
467866:outs   dx,BYTE PTR ds:[esi]
467867:bound  ebp,QWORD PTR gs:[edi+0x20]
46786b:outs   dx,BYTE PTR ds:[esi]
46786c:gs push 0x73
46786f:outs   dx,DWORD PTR ds:[esi]
467870:jne    0x467892
467872:jp     0x4678d5
467874:fs loope 0x4678e5
467877:jns    0x467899
467879:jo     0x4678ea
46787b:jp     0x4678e6
46787d:arpl   WORD PTR [ebp+0x20],esp
467880:jo     0x4678f4
467882:outs   dx,DWORD PTR ds:[esi]
467883:and    BYTE PTR [esi-0x66],dh
467886:arpl   WORD PTR gs:[eax+0x6e],ebp
46788a:jns    0x4678ac
46788c:call   0x6a3ef205
467891:and    BYTE PTR [eax+0x61],dh
467894:arpl   WORD PTR [ebp+0x61],ebp
467897:outs   dx,BYTE PTR ds:[esi]
467898:jns    0x4678bb
46789a:add    BYTE PTR [eax],al
46789c:cmp    BYTE PTR ds:0x46be50,0x0
4678a3:jne    0x4678b1
4678a5:mov    edx,DWORD PTR ds:0x46bc3c
4678ab:call   0x46773c
4678b0:ret
4678b1:call   0x466bd0
4678b6:test   al,al
4678b8:jne    0x4678cf
4678ba:push   0x0
4678bc:mov    cx,WORD PTR ds:0x4678d0
4678c3:xor    edx,edx
4678c5:mov    eax,0x4678dc
4678ca:call   0x429b7c
4678cf:ret
4678d0:add    al,0x0
4678d2:add    BYTE PTR [eax],al
4678d4:(bad)
4678d5:(bad)
4678d6:(bad)
4678d7:jmp    FWORD PTR [edx+0x0]
4678da:add    BYTE PTR [eax],al
4678dc:push   ebx
4678dd:outs   dx,DWORD PTR ds:[esi]
4678de:jne    0x467942
4678e0:outs   dx,DWORD PTR ds:[esi]
4678e1:jb     0x467903
4678e3:outs   dx,BYTE PTR ds:[esi]
4678e4:gs ins BYTE PTR es:[edi],dx
4678e6:jp     0x46794d
4678e8:and    BYTE PTR [ebp+0x6c],dh
4678eb:outs   dx,DWORD PTR ds:[esi]
4678ec:sahf
4678ed:imul   esi,DWORD PTR [esp+ebp*1+0x20],0x656c2076
4678f4:
4678f5:jbe    0x46795c
4678f7:ins    BYTE PTR es:[edi],dx
4678f8:jne    0x46791a
4678fa:outs   dx,BYTE PTR ds:[esi]
4678fb:outs   dx,BYTE PTR gs:[esi]
4678fd:in     eax,dx
4678fe:and    BYTE PTR [ecx+0x6e],ah
467901:imul   esp,DWORD PTR [eax],0x6e64656a
467907:popa
467908:and    BYTE PTR [ebx+0x75],ch
46790b:ins    BYTE PTR es:[edi],dx
46790c:imul   ebp,eax,0x202c616b
467912:outs   dx,BYTE PTR ds:[esi]
467913:bound  ebp,QWORD PTR gs:[edi+0x20]
467917:outs   dx,BYTE PTR ds:[esi]
467918:gs push 0x73
46791b:outs   dx,DWORD PTR ds:[esi]
46791c:jne    0x46793e
46791e:jp     0x467981
467920:fs loope 0x467991
467923:jns    0x467945
467925:jo     0x467996
467927:jp     0x467992
467929:arpl   WORD PTR [ebp+0x20],esp
46792c:jo     0x4679a0
46792e:outs   dx,DWORD PTR ds:[esi]
46792f:and    BYTE PTR [esi-0x66],dh
467932:arpl   WORD PTR gs:[eax+0x6e],ebp
467936:jns    0x467958
467938:call   0x6a3ef2b1
46793d:and    BYTE PTR [eax+0x61],dh
467940:arpl   WORD PTR [ebp+0x61],ebp
467943:outs   dx,BYTE PTR ds:[esi]
467944:jns    0x467967
467946:add    BYTE PTR [eax],al
467948:cmp    BYTE PTR ds:0x46be50,0x0
46794f:jne    0x46795d
467951:mov    edx,DWORD PTR ds:0x46bc3c
467957:call   0x46773c
46795c:ret
46795d:call   0x466bd0
467962:test   al,al
467964:jne    0x46797b
467966:push   0x0
467968:mov    cx,WORD PTR ds:0x46797c
46796f:xor    edx,edx
467971:mov    eax,0x467988
467976:call   0x429b7c
46797b:ret
46797c:add    al,0x0
46797e:add    BYTE PTR [eax],al
467980:(bad)
467981:(bad)
467982:(bad)
467983:jmp    FWORD PTR [edx+0x0]
467986:add    BYTE PTR [eax],al
467988:push   ebx
467989:outs   dx,DWORD PTR ds:[esi]
46798a:jne    0x4679ee
46798c:outs   dx,DWORD PTR ds:[esi]
46798d:jb     0x4679af
46798f:outs   dx,BYTE PTR ds:[esi]
467990:gs ins BYTE PTR es:[edi],dx
467992:jp     0x4679f9
467994:and    BYTE PTR [ebp+0x6c],dh
467997:outs   dx,DWORD PTR ds:[esi]
467998:sahf
467999:imul   esi,DWORD PTR [esp+ebp*1+0x20],0x656c2076
4679a0:
4679a1:jbe    0x467a08
4679a3:ins    BYTE PTR es:[edi],dx
4679a4:jne    0x4679c6
4679a6:outs   dx,BYTE PTR ds:[esi]
4679a7:outs   dx,BYTE PTR gs:[esi]
4679a9:in     eax,dx
4679aa:and    BYTE PTR [ecx+0x6e],ah
4679ad:imul   esp,DWORD PTR [eax],0x6e64656a
4679b3:popa
4679b4:and    BYTE PTR [ebx+0x75],ch
4679b7:ins    BYTE PTR es:[edi],dx
4679b8:imul   ebp,eax,0x202c616b
4679be:outs   dx,BYTE PTR ds:[esi]
4679bf:bound  ebp,QWORD PTR gs:[edi+0x20]
4679c3:outs   dx,BYTE PTR ds:[esi]
4679c4:gs push 0x73
4679c7:outs   dx,DWORD PTR ds:[esi]
4679c8:jne    0x4679ea
4679ca:jp     0x467a2d
4679cc:fs loope 0x467a3d
4679cf:jns    0x4679f1
4679d1:jo     0x467a42
4679d3:jp     0x467a3e
4679d5:arpl   WORD PTR [ebp+0x20],esp
4679d8:jo     0x467a4c
4679da:outs   dx,DWORD PTR ds:[esi]
4679db:and    BYTE PTR [esi-0x66],dh
4679de:arpl   WORD PTR gs:[eax+0x6e],ebp
4679e2:jns    0x467a04
4679e4:call   0x6a3ef35d
4679e9:and    BYTE PTR [eax+0x61],dh
4679ec:arpl   WORD PTR [ebp+0x61],ebp
4679ef:outs   dx,BYTE PTR ds:[esi]
4679f0:jns    0x467a13
4679f2:add    BYTE PTR [eax],al
4679f4:push   ebp
4679f5:mov    ebp,esp
4679f7:push   0x0
4679f9:push   ebx
4679fa:push   esi
4679fb:mov    esi,eax
4679fd:xor    eax,eax
4679ff:push   ebp
467a00:push   0x467ac7
467a05:push   DWORD PTR fs:[eax]
467a08:mov    DWORD PTR fs:[eax],esp
467a0b:xor    ebx,ebx
467a0d:cmp    BYTE PTR ds:0x46be51,0x0
467a14:je     0x467aac
467a1a:push   0x0
467a1c:push   0x467adc
467a21:push   DWORD PTR ds:0x46be4c
467a27:push   0x467b04
467a2c:lea    eax,[ebp-0x4]
467a2f:mov    edx,0x3
467a34:call   0x404a98
467a39:mov    eax,DWORD PTR [ebp-0x4]
467a3c:mov    cx,WORD PTR ds:0x467b08
467a43:mov    dl,0x3
467a45:call   0x429b7c
467a4a:cmp    eax,0xffff
467a4f:jbe    0x467a56
467a51:call   0x403900
467a56:cmp    ax,0x6
467a5a:jne    0x467a9f
467a5c:cmp    BYTE PTR ds:0x46be50,0x0
467a63:jne    0x467a74
467a65:mov    edx,DWORD PTR ds:0x46bc3c
467a6b:mov    eax,esi
467a6d:call   0x46773c
467a72:jmp    0x467a94
467a74:call   0x466bd0
467a79:test   al,al
467a7b:jne    0x467a94
467a7d:push   0x0
467a7f:mov    cx,WORD PTR ds:0x467b0c
467a86:xor    edx,edx
467a88:mov    eax,0x467b18
467a8d:call   0x429b7c
467a92:mov    bl,0x1
467a94:test   bl,bl
467a96:jne    0x467ab1
467a98:call   0x466094
467a9d:jmp    0x467ab1
467a9f:cmp    ax,0x7
467aa3:jne    0x467ab1
467aa5:call   0x466094
467aaa:jmp    0x467ab1
467aac:call   0x466094
467ab1:xor    eax,eax
467ab3:pop    edx
467ab4:pop    ecx
467ab5:pop    ecx
467ab6:mov    DWORD PTR fs:[eax],edx
467ab9:push   0x467ace
467abe:lea    eax,[ebp-0x4]
467ac1:call   0x404718
467ac6:ret
467ac7:jmp    0x40411c
467acc:jmp    0x467abe
467ace:pop    esi
467acf:pop    ebx
467ad0:pop    ecx
467ad1:pop    ebp
467ad2:ret
467ad3:add    bh,bh
467ad5:(bad)
467ad6:(bad)
467ad7:call   FWORD PTR [esi]
467ad9:add    BYTE PTR [eax],al
467adb:add    BYTE PTR [ebx+0x68],al
467ade:arpl   WORD PTR [ebp+0x74],esp
467ae1:and    BYTE PTR gs:[ebp+0x6c],dh
467ae5:outs   dx,DWORD PTR ds:[esi]
467ae6:sahf
467ae7:imul   esi,DWORD PTR [eax+eiz*1+0x7a],0x796eec6d
467aee:
467aef:and    BYTE PTR [esi+0x20],dh
467af2:jae    0x467b63
467af4:jne    0x467b58
467af6:outs   dx,DWORD PTR ds:[esi]
467af7:jb     0x467b6e
467af9:and    BYTE PTR [eax],al
467afb:add    bh,bh
467afd:(bad)
467afe:(bad)
467aff:inc    DWORD PTR [ecx]
467b01:add    BYTE PTR [eax],al
467b03:add    BYTE PTR [edi],bh
467b05:add    BYTE PTR [eax],al
467b07:add    BYTE PTR [ebx],al
467b09:add    BYTE PTR [eax],al
467b0b:add    BYTE PTR [eax+eax*1],al
467b0e:add    BYTE PTR [eax],al
467b10:(bad)
467b11:(bad)
467b12:(bad)
467b13:jmp    FWORD PTR [edx+0x0]
467b16:add    BYTE PTR [eax],al
467b18:push   ebx
467b19:outs   dx,DWORD PTR ds:[esi]
467b1a:jne    0x467b7e
467b1c:outs   dx,DWORD PTR ds:[esi]
467b1d:jb     0x467b3f
467b1f:outs   dx,BYTE PTR ds:[esi]
467b20:gs ins BYTE PTR es:[edi],dx
467b22:jp     0x467b89
467b24:and    BYTE PTR [ebp+0x6c],dh
467b27:outs   dx,DWORD PTR ds:[esi]
467b28:sahf
467b29:imul   esi,DWORD PTR [esp+ebp*1+0x20],0x656c2076
467b30:
467b31:jbe    0x467b98
467b33:ins    BYTE PTR es:[edi],dx
467b34:jne    0x467b56
467b36:outs   dx,BYTE PTR ds:[esi]
467b37:outs   dx,BYTE PTR gs:[esi]
467b39:in     eax,dx
467b3a:and    BYTE PTR [ecx+0x6e],ah
467b3d:imul   esp,DWORD PTR [eax],0x6e64656a
467b43:popa
467b44:and    BYTE PTR [ebx+0x75],ch
467b47:ins    BYTE PTR es:[edi],dx
467b48:imul   ebp,eax,0x202c616b
467b4e:outs   dx,BYTE PTR ds:[esi]
467b4f:bound  ebp,QWORD PTR gs:[edi+0x20]
467b53:outs   dx,BYTE PTR ds:[esi]
467b54:gs push 0x73
467b57:outs   dx,DWORD PTR ds:[esi]
467b58:jne    0x467b7a
467b5a:jp     0x467bbd
467b5c:fs loope 0x467bcd
467b5f:jns    0x467b81
467b61:jo     0x467bd2
467b63:jp     0x467bce
467b65:arpl   WORD PTR [ebp+0x20],esp
467b68:jo     0x467bdc
467b6a:outs   dx,DWORD PTR ds:[esi]
467b6b:and    BYTE PTR [esi-0x66],dh
467b6e:arpl   WORD PTR gs:[eax+0x6e],ebp
467b72:jns    0x467b94
467b74:call   0x6a3ef4ed
467b79:and    BYTE PTR [eax+0x61],dh
467b7c:arpl   WORD PTR [ebp+0x61],ebp
467b7f:outs   dx,BYTE PTR ds:[esi]
467b80:jns    0x467ba3
467b82:add    BYTE PTR [eax],al
467b84:push   ebp
467b85:mov    ebp,esp
467b87:push   0x0
467b89:push   ebx
467b8a:mov    ebx,eax
467b8c:xor    eax,eax
467b8e:push   ebp
467b8f:push   0x467c31
467b94:push   DWORD PTR fs:[eax]
467b97:mov    DWORD PTR fs:[eax],esp
467b9a:cmp    BYTE PTR ds:0x46be51,0x0
467ba1:je     0x467c1b
467ba3:push   0x0
467ba5:push   0x467c44
467baa:push   DWORD PTR ds:0x46be4c
467bb0:push   0x467c6c
467bb5:lea    eax,[ebp-0x4]
467bb8:mov    edx,0x3
467bbd:call   0x404a98
467bc2:mov    eax,DWORD PTR [ebp-0x4]
467bc5:mov    cx,WORD PTR ds:0x467c70
467bcc:mov    dl,0x3
467bce:call   0x429b7c
467bd3:cmp    eax,0xffff
467bd8:jbe    0x467bdf
467bda:call   0x403900
467bdf:cmp    ax,0x6
467be3:jne    0x467c1b
467be5:cmp    BYTE PTR ds:0x46be50,0x0
467bec:jne    0x467bfd
467bee:mov    edx,DWORD PTR ds:0x46bc3c
467bf4:mov    eax,ebx
467bf6:call   0x46773c
467bfb:jmp    0x467c1b
467bfd:call   0x466bd0
467c02:test   al,al
467c04:jne    0x467c1b
467c06:push   0x0
467c08:mov    cx,WORD PTR ds:0x467c74
467c0f:xor    edx,edx
467c11:mov    eax,0x467c80
467c16:call   0x429b7c
467c1b:xor    eax,eax
467c1d:pop    edx
467c1e:pop    ecx
467c1f:pop    ecx
467c20:mov    DWORD PTR fs:[eax],edx
467c23:push   0x467c38
467c28:lea    eax,[ebp-0x4]
467c2b:call   0x404718
467c30:ret
467c31:jmp    0x40411c
467c36:jmp    0x467c28
467c38:pop    ebx
467c39:pop    ecx
467c3a:pop    ebp
467c3b:ret
467c3c:(bad)
467c3d:(bad)
467c3e:(bad)
467c3f:call   FWORD PTR [esi]
467c41:add    BYTE PTR [eax],al
467c43:add    BYTE PTR [ebx+0x68],al
467c46:arpl   WORD PTR [ebp+0x74],esp
467c49:and    BYTE PTR gs:[ebp+0x6c],dh
467c4d:outs   dx,DWORD PTR ds:[esi]
467c4e:sahf
467c4f:imul   esi,DWORD PTR [eax+eiz*1+0x7a],0x796eec6d
467c56:
467c57:and    BYTE PTR [esi+0x20],dh
467c5a:jae    0x467ccb
467c5c:jne    0x467cc0
467c5e:outs   dx,DWORD PTR ds:[esi]
467c5f:jb     0x467cd6
467c61:and    BYTE PTR [eax],al
467c63:add    bh,bh
467c65:(bad)
467c66:(bad)
467c67:inc    DWORD PTR [ecx]
467c69:add    BYTE PTR [eax],al
467c6b:add    BYTE PTR [edi],bh
467c6d:add    BYTE PTR [eax],al
467c6f:add    BYTE PTR [ebx],al
467c71:add    BYTE PTR [eax],al
467c73:add    BYTE PTR [eax+eax*1],al
467c76:add    BYTE PTR [eax],al
467c78:(bad)
467c79:(bad)
467c7a:(bad)
467c7b:jmp    FWORD PTR [edx+0x0]
467c7e:add    BYTE PTR [eax],al
467c80:push   ebx
467c81:outs   dx,DWORD PTR ds:[esi]
467c82:jne    0x467ce6
467c84:outs   dx,DWORD PTR ds:[esi]
467c85:jb     0x467ca7
467c87:outs   dx,BYTE PTR ds:[esi]
467c88:gs ins BYTE PTR es:[edi],dx
467c8a:jp     0x467cf1
467c8c:and    BYTE PTR [ebp+0x6c],dh
467c8f:outs   dx,DWORD PTR ds:[esi]
467c90:sahf
467c91:imul   esi,DWORD PTR [esp+ebp*1+0x20],0x656c2076
467c98:
467c99:jbe    0x467d00
467c9b:ins    BYTE PTR es:[edi],dx
467c9c:jne    0x467cbe
467c9e:outs   dx,BYTE PTR ds:[esi]
467c9f:outs   dx,BYTE PTR gs:[esi]
467ca1:in     eax,dx
467ca2:and    BYTE PTR [ecx+0x6e],ah
467ca5:imul   esp,DWORD PTR [eax],0x6e64656a
467cab:popa
467cac:and    BYTE PTR [ebx+0x75],ch
467caf:ins    BYTE PTR es:[edi],dx
467cb0:imul   ebp,eax,0x202c616b
467cb6:outs   dx,BYTE PTR ds:[esi]
467cb7:bound  ebp,QWORD PTR gs:[edi+0x20]
467cbb:outs   dx,BYTE PTR ds:[esi]
467cbc:gs push 0x73
467cbf:outs   dx,DWORD PTR ds:[esi]
467cc0:jne    0x467ce2
467cc2:jp     0x467d25
467cc4:fs loope 0x467d35
467cc7:jns    0x467ce9
467cc9:jo     0x467d3a
467ccb:jp     0x467d36
467ccd:arpl   WORD PTR [ebp+0x20],esp
467cd0:jo     0x467d44
467cd2:outs   dx,DWORD PTR ds:[esi]
467cd3:and    BYTE PTR [esi-0x66],dh
467cd6:arpl   WORD PTR gs:[eax+0x6e],ebp
467cda:jns    0x467cfc
467cdc:call   0x6a3ef655
467ce1:and    BYTE PTR [eax+0x61],dh
467ce4:arpl   WORD PTR [ebp+0x61],ebp
467ce7:outs   dx,BYTE PTR ds:[esi]
467ce8:jns    0x467d0b
467cea:add    BYTE PTR [eax],al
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
46830b:add    BYTE PTR [eax+eax*1],al
46830e:add    BYTE PTR [eax],al
468310:(bad)
468311:(bad)
468312:(bad)
468313:call   FWORD PTR [ebx]
468315:add    BYTE PTR [eax],al
468317:add    BYTE PTR [ebx+0x68],al
46831a:jns    0x46837e
46831c:popa
46831d:and    BYTE PTR [eax-0x8],dh
468320:imul   esp,DWORD PTR [eax],0xede8616e
468326:je     0x468309
468328:outs   dx,BYTE PTR ds:[esi]
468329:in     eax,dx
46832a:and    BYTE PTR [ebx+0x6f],dh
46832d:jne    0x468391
46832f:outs   dx,DWORD PTR ds:[esi]
468330:jb     0x4683a7
468332:and    DWORD PTR [eax],eax
468334:push   ebp
468335:mov    ebp,esp
468337:xor    ecx,ecx
468339:push   ecx
46833a:push   ecx
46833b:push   ecx
46833c:push   ecx
46833d:push   ebx
46833e:push   esi
46833f:mov    esi,eax
468341:xor    eax,eax
468343:push   ebp
468344:push   0x46847b
468349:push   DWORD PTR fs:[eax]
46834c:mov    DWORD PTR fs:[eax],esp
46834f:mov    BYTE PTR [ebp-0x1],0x0
468353:xor    ebx,ebx
468355:cmp    BYTE PTR ds:0x46be51,0x0
46835c:je     0x4683e8
468362:push   0x0
468364:push   0x468490
468369:push   DWORD PTR ds:0x46be4c
46836f:push   0x4684b8
468374:lea    eax,[ebp-0x8]
468377:mov    edx,0x3
46837c:call   0x404a98
468381:mov    eax,DWORD PTR [ebp-0x8]
468384:mov    cx,WORD PTR ds:0x4684bc
46838b:mov    dl,0x3
46838d:call   0x429b7c
468392:cmp    eax,0xffff
468397:jbe    0x46839e
468399:call   0x403900
46839e:cmp    ax,0x6
4683a2:jne    0x4683e0
4683a4:cmp    BYTE PTR ds:0x46be50,0x0
4683ab:jne    0x4683bc
4683ad:mov    edx,DWORD PTR ds:0x46bc3c
4683b3:mov    eax,esi
4683b5:call   0x46773c
4683ba:jmp    0x4683e8
4683bc:call   0x466bd0
4683c1:test   al,al
4683c3:jne    0x4683e8
4683c5:push   0x0
4683c7:mov    cx,WORD PTR ds:0x4684c0
4683ce:xor    edx,edx
4683d0:mov    eax,0x4684cc
4683d5:call   0x429b7c
4683da:mov    BYTE PTR [ebp-0x1],0x1
4683de:jmp    0x4683e8
4683e0:cmp    ax,0x7
4683e4:je     0x4683e8
4683e6:mov    bl,0x1
4683e8:cmp    BYTE PTR [ebp-0x1],0x0
4683ec:jne    0x468455
4683ee:test   bl,bl
4683f0:jne    0x468455
4683f2:mov    eax,DWORD PTR [esi+0x320]
4683f8:mov    edx,DWORD PTR [eax]
4683fa:call   DWORD PTR [edx+0x3c]
4683fd:test   al,al
4683ff:je     0x468455
468401:lea    edx,[ebp-0xc]
468404:mov    eax,DWORD PTR [esi+0x320]
46840a:call   0x428e28
46840f:mov    edx,DWORD PTR [ebp-0xc]
468412:mov    eax,0x46be4c
468417:call   0x40476c
46841c:lea    eax,[ebp-0x10]
46841f:mov    ecx,DWORD PTR ds:0x46be4c
468425:mov    edx,0x468540
46842a:call   0x404a24
46842f:mov    edx,DWORD PTR [ebp-0x10]
468432:mov    eax,ds:0x46bc3c
468437:call   0x441348
46843c:call   0x467cec
468441:test   al,al
468443:je     0x468455
468445:mov    dl,BYTE PTR ds:0x46be4a
46844b:mov    al,ds:0x46be4b
468450:call   0x466500
468455:xor    eax,eax
468457:pop    edx
468458:pop    ecx
468459:pop    ecx
46845a:mov    DWORD PTR fs:[eax],edx
46845d:push   0x468482
468462:lea    eax,[ebp-0x10]
468465:call   0x404718
46846a:lea    eax,[ebp-0xc]
46846d:call   0x404718
468472:lea    eax,[ebp-0x8]
468475:call   0x404718
46847a:ret
46847b:jmp    0x40411c
468480:jmp    0x468462
468482:pop    esi
468483:pop    ebx
468484:mov    esp,ebp
468486:pop    ebp
468487:ret
468488:(bad)
468489:(bad)
46848a:(bad)
46848b:call   FWORD PTR [esi]
46848d:add    BYTE PTR [eax],al
46848f:add    BYTE PTR [ebx+0x68],al
468492:arpl   WORD PTR [ebp+0x74],esp
468495:and    BYTE PTR gs:[ebp+0x6c],dh
468499:outs   dx,DWORD PTR ds:[esi]
46849a:sahf
46849b:imul   esi,DWORD PTR [eax+eiz*1+0x7a],0x796eec6d
4684a2:
4684a3:and    BYTE PTR [esi+0x20],dh
4684a6:jae    0x468517
4684a8:jne    0x46850c
4684aa:outs   dx,DWORD PTR ds:[esi]
4684ab:jb     0x468522
4684ad:and    BYTE PTR [eax],al
4684af:add    bh,bh
4684b1:(bad)
4684b2:(bad)
4684b3:inc    DWORD PTR [ecx]
4684b5:add    BYTE PTR [eax],al
4684b7:add    BYTE PTR [edi],bh
4684b9:add    BYTE PTR [eax],al
4684bb:add    BYTE PTR [ebx],al
4684bd:add    BYTE PTR [eax],al
4684bf:add    BYTE PTR [eax+eax*1],al
4684c2:add    BYTE PTR [eax],al
4684c4:(bad)
4684c5:(bad)
4684c6:(bad)
4684c7:jmp    FWORD PTR [edx+0x0]
4684ca:add    BYTE PTR [eax],al
4684cc:push   ebx
4684cd:outs   dx,DWORD PTR ds:[esi]
4684ce:jne    0x468532
4684d0:outs   dx,DWORD PTR ds:[esi]
4684d1:jb     0x4684f3
4684d3:outs   dx,BYTE PTR ds:[esi]
4684d4:gs ins BYTE PTR es:[edi],dx
4684d6:jp     0x46853d
4684d8:and    BYTE PTR [ebp+0x6c],dh
4684db:outs   dx,DWORD PTR ds:[esi]
4684dc:sahf
4684dd:imul   esi,DWORD PTR [esp+ebp*1+0x20],0x656c2076
4684e4:
4684e5:jbe    0x46854c
4684e7:ins    BYTE PTR es:[edi],dx
4684e8:jne    0x46850a
4684ea:outs   dx,BYTE PTR ds:[esi]
4684eb:outs   dx,BYTE PTR gs:[esi]
4684ed:in     eax,dx
4684ee:and    BYTE PTR [ecx+0x6e],ah
4684f1:imul   esp,DWORD PTR [eax],0x6e64656a
4684f7:popa
4684f8:and    BYTE PTR [ebx+0x75],ch
4684fb:ins    BYTE PTR es:[edi],dx
4684fc:imul   ebp,eax,0x202c616b
468502:outs   dx,BYTE PTR ds:[esi]
468503:bound  ebp,QWORD PTR gs:[edi+0x20]
468507:outs   dx,BYTE PTR ds:[esi]
468508:gs push 0x73
46850b:outs   dx,DWORD PTR ds:[esi]
46850c:jne    0x46852e
46850e:jp     0x468571
468510:fs loope 0x468581
468513:jns    0x468535
468515:jo     0x468586
468517:jp     0x468582
468519:arpl   WORD PTR [ebp+0x20],esp
46851c:jo     0x468590
46851e:outs   dx,DWORD PTR ds:[esi]
46851f:and    BYTE PTR [esi-0x66],dh
468522:arpl   WORD PTR gs:[eax+0x6e],ebp
468526:jns    0x468548
468528:call   0x6a3efea1
46852d:and    BYTE PTR [eax+0x61],dh
468530:arpl   WORD PTR [ebp+0x61],ebp
468533:outs   dx,BYTE PTR ds:[esi]
468534:jns    0x468557
468536:add    BYTE PTR [eax],al
468538:(bad)
468539:(bad)
46853a:(bad)
46853b:call   DWORD PTR [eax]
46853d:add    BYTE PTR [eax],al
46853f:add    BYTE PTR [eax+0x61],dl
468542:arpl   WORD PTR [ebp+0x61],ebp
468545:outs   dx,BYTE PTR ds:[esi]
468546:and    BYTE PTR [ebp+0x64],al
468549:imul   esi,DWORD PTR [edi+ebp*2+0x72],0x202d20
468550:
468551:add    BYTE PTR [eax],al
468553:add    BYTE PTR [ecx+0x46a008],ah
468559:mov    eax,DWORD PTR [eax]
46855b:mov    edx,DWORD PTR [eax]
46855d:call   DWORD PTR [edx+0xec]
468563:dec    eax
468564:jne    0x468572
468566:mov    eax,ds:0x46a008
46856b:mov    eax,DWORD PTR [eax]
46856d:call   0x45d500
468572:ret
468573:nop
468574:push   ebp
468575:mov    ebp,esp
468577:push   ecx
468578:push   ebx
468579:push   esi
46857a:push   edi
46857b:mov    BYTE PTR [ebp-0x1],cl
46857e:mov    esi,DWORD PTR [ebp+0x8]
468581:mov    edi,DWORD PTR [ebp+0xc]
468584:xor    ebx,ebx
468586:test   BYTE PTR [ebp-0x1],0x8
46858a:jne    0x468596
46858c:test   BYTE PTR [ebp-0x1],0x10
468590:je     0x468688
468596:test   edi,edi
468598:jle    0x468688
46859e:cmp    edi,0x30d
4685a4:jge    0x468688
4685aa:test   esi,esi
4685ac:jle    0x468688
4685b2:cmp    esi,0x186
4685b8:jge    0x468688
4685be:test   BYTE PTR [ebp-0x1],0x10
4685c2:je     0x4685d1
4685c4:mov    bl,BYTE PTR ds:0x46bc40
4685ca:mov    BYTE PTR ds:0x46bc40,0x0
4685d1:mov    eax,edi
4685d3:sub    eax,0x1
4685d6:jno    0x4685dd
4685d8:call   0x403908
4685dd:mov    ecx,0x1a
4685e2:cdq
4685e3:idiv   ecx
4685e5:imul   eax,eax,0x1a
4685e8:jno    0x4685ef
4685ea:call   0x403908
4685ef:add    eax,0x1
4685f2:jno    0x4685f9
4685f4:call   0x403908
4685f9:mov    edi,eax
4685fb:mov    eax,esi
4685fd:sub    eax,0x1
468600:jno    0x468607
468602:call   0x403908
468607:mov    ecx,0x1a
46860c:cdq
46860d:idiv   ecx
46860f:imul   eax,eax,0x1a
468612:jno    0x468619
468614:call   0x403908
468619:add    eax,0x1
46861c:jno    0x468623
46861e:call   0x403908
468623:mov    esi,eax
468625:mov    eax,esi
468627:mov    ecx,0x1a
46862c:cdq
46862d:idiv   ecx
46862f:mov    ecx,eax
468631:add    ecx,0x1
468634:jno    0x46863b
468636:call   0x403908
46863b:cmp    ecx,0xff
468641:jbe    0x468648
468643:call   0x403900
468648:mov    eax,edi
46864a:push   ecx
46864b:mov    ecx,0x1a
468650:cdq
468651:idiv   ecx
468653:pop    ecx
468654:add    eax,0x1
468657:jno    0x46865e
468659:call   0x403908
46865e:cmp    eax,0xff
468663:jbe    0x46866a
468665:call   0x403900
46866a:mov    edx,eax
46866c:mov    eax,ecx
46866e:call   0x4667cc
468673:mov    edx,esi
468675:mov    eax,edi
468677:call   0x466300
46867c:test   BYTE PTR [ebp-0x1],0x10
468680:je     0x468688
468682:mov    BYTE PTR ds:0x46bc40,bl
468688:pop    edi
468689:pop    esi
46868a:pop    ebx
46868b:pop    ecx
46868c:pop    ebp
46868d:ret    0x8
468690:push   ebp
468691:mov    ebp,esp
468693:push   ecx
468694:push   ebx
468695:push   esi
468696:push   edi
468697:mov    esi,DWORD PTR [ebp+0x8]
46869a:mov    edi,DWORD PTR [ebp+0xc]
46869d:mov    ebx,DWORD PTR [ebp+0x10]
4686a0:mov    BYTE PTR ds:0x46be51,0x1
4686a7:mov    BYTE PTR [ebp-0x1],0x0
4686ab:test   bl,0x8
4686ae:jne    0x4686b9
4686b0:test   bl,0x10
4686b3:je     0x4687b7
4686b9:test   edi,edi
4686bb:jle    0x4687b7
4686c1:cmp    edi,0x30d
4686c7:jge    0x4687b7
4686cd:test   esi,esi
4686cf:jle    0x4687b7
4686d5:cmp    esi,0x186
4686db:jge    0x4687b7
4686e1:test   bl,0x10
4686e4:setne  al
4686e7:test   al,al
4686e9:je     0x4686fa
4686eb:mov    al,ds:0x46bc40
4686f0:mov    BYTE PTR [ebp-0x1],al
4686f3:mov    BYTE PTR ds:0x46bc40,0x0
4686fa:mov    eax,edi
4686fc:sub    eax,0x1
4686ff:jno    0x468706
468701:call   0x403908
468706:mov    ecx,0x1a
46870b:cdq
46870c:idiv   ecx
46870e:imul   eax,eax,0x1a
468711:jno    0x468718
468713:call   0x403908
468718:add    eax,0x1
46871b:jno    0x468722
46871d:call   0x403908
468722:mov    edi,eax
468724:mov    eax,esi
468726:sub    eax,0x1
468729:jno    0x468730
46872b:call   0x403908
468730:mov    ecx,0x1a
468735:cdq
468736:idiv   ecx
468738:imul   eax,eax,0x1a
46873b:jno    0x468742
46873d:call   0x403908
468742:add    eax,0x1
468745:jno    0x46874c
468747:call   0x403908
46874c:mov    esi,eax
46874e:mov    eax,esi
468750:mov    ecx,0x1a
468755:cdq
468756:idiv   ecx
468758:mov    ecx,eax
46875a:add    ecx,0x1
46875d:jno    0x468764
46875f:call   0x403908
468764:cmp    ecx,0xff
46876a:jbe    0x468771
46876c:call   0x403900
468771:mov    eax,edi
468773:push   ecx
468774:mov    ecx,0x1a
468779:cdq
46877a:idiv   ecx
46877c:pop    ecx
46877d:add    eax,0x1
468780:jno    0x468787
468782:call   0x403908
468787:cmp    eax,0xff
46878c:jbe    0x468793
46878e:call   0x403900
468793:mov    edx,eax
468795:mov    eax,ecx
468797:call   0x4667cc
46879c:mov    edx,esi
46879e:mov    eax,edi
4687a0:call   0x466300
4687a5:test   bl,0x10
4687a8:setne  al
4687ab:test   al,al
4687ad:je     0x4687b7
4687af:mov    al,BYTE PTR [ebp-0x1]
4687b2:mov    ds:0x46bc40,al
4687b7:pop    edi
4687b8:pop    esi
4687b9:pop    ebx
4687ba:pop    ecx
4687bb:pop    ebp
4687bc:ret    0xc
4687bf:nop
4687c0:mov    dl,0x1e
4687c2:mov    al,0xf
4687c4:call   0x466500
4687c9:ret
4687ca:mov    eax,eax
4687cc:mov    BYTE PTR ds:0x46bc40,0x5
4687d3:mov    edx,0x4687ec
4687d8:mov    eax,DWORD PTR [eax+0x3a4]
4687de:call   0x441348
4687e3:ret
4687e4:(bad)
4687e5:(bad)
4687e6:(bad)
4687e7:inc    DWORD PTR ds:0x5a000000
4687ed:gs out dx,eax
4687ef:and    BYTE PTR ds:0xc6000000,dh
4687f5:add    eax,0x46bc40
4687fa:push   es
4687fb:mov    edx,0x468814
468800:mov    eax,DWORD PTR [eax+0x3a4]
468806:call   0x441348
46880b:ret
46880c:(bad)
46880d:(bad)
46880e:(bad)
46880f:inc    DWORD PTR ds:0x5a000000
468815:gs out dx,eax
468817:and    BYTE PTR [esi],dh
468819:add    BYTE PTR [eax],al
46881b:add    BYTE PTR [ebp-0x75],dl
46881e:in     al,dx
46881f:xor    eax,eax
468821:push   ebp
468822:push   0x46884d
468827:push   DWORD PTR fs:[eax]
46882a:mov    DWORD PTR fs:[eax],esp
46882d:inc    DWORD PTR ds:0x46be54
468833:jne    0x46883f
468835:mov    eax,0x46be4c
46883a:call   0x404718
46883f:xor    eax,eax
468841:pop    edx
468842:pop    ecx
468843:pop    ecx
468844:mov    DWORD PTR fs:[eax],edx
468847:push   0x468854
46884c:ret
46884d:jmp    0x40411c
468852:jmp    0x46884c
468854:pop    ebp
468855:ret
468856:mov    eax,eax
468858:sub    DWORD PTR ds:0x46be54,0x1
46885f:ret
468860:push   ebp
468861:mov    ebp,esp
468863:xor    eax,eax
468865:push   ebp
468866:push   0x46887f
46886b:push   DWORD PTR fs:[eax]
46886e:mov    DWORD PTR fs:[eax],esp
468871:xor    eax,eax
468873:pop    edx
468874:pop    ecx
468875:pop    ecx
468876:mov    DWORD PTR fs:[eax],edx
468879:push   0x468886
46887e:ret
46887f:jmp    0x40411c
468884:jmp    0x46887e
468886:pop    ebp
468887:ret
468888:add    BYTE PTR ds:[eax],al
46888b:add    BYTE PTR [eax-0x3ffb978],dl
468891:gs inc eax
468893:add    ah,cl
468895:gs inc eax
468897:add    al,cl
468899:arpl   WORD PTR [eax+0x0],eax
46889c:push   0x74004063
4688a1:inc    ax
4688a3:add    BYTE PTR [esi+eiz*2+0x40],al
4688a7:add    BYTE PTR [ebx+esi*2+0x40],dh
4688ab:add    BYTE PTR [ebx+esi*2+0x40],al
4688af:add    BYTE PTR [ebx+esi*2+0x737c0040],ch
4688b6:inc    eax
4688b7:add    al,cl
4688b9:sbb    BYTE PTR [ecx+0x0],al
4688bc:cwde
4688bd:sbb    BYTE PTR [ecx+0x0],al
4688c0:mov    esp,0x8c004076
4688c5:jbe    0x468907
4688c7:add    al,dl
4688c9:fadd   QWORD PTR [eax+0x0]
4688cc:push   eax
4688cd:fild   DWORD PTR [eax+0x0]
4688d0:cmp    al,0xe5
4688d2:inc    eax
4688d3:add    BYTE PTR [eiz*8+0xee40040],cl
4688da:inc    ecx
4688db:add    BYTE PTR [esi+ecx*1+0x41],ch
4688df:add    BYTE PTR [eax+0x78004110],ch
4688e5:adc    BYTE PTR [ecx+0x0],al
4688e8:nop
4688e9:sbb    BYTE PTR [ecx+0x0],al
4688ec:inc    eax
4688ed:sbb    BYTE PTR [ecx+0x0],al
4688f0:or     BYTE PTR [eax-0x50a7ffbf],dh
4688f6:inc    ecx
4688f7:add    BYTE PTR [edx+eax*2+0x42],dl
4688fb:add    BYTE PTR [edx+eax*2],ah
4688fe:inc    edx
4688ff:add    BYTE PTR [eax*2+0x44dc0042],cl
468906:inc    edx
468907:add    BYTE PTR [esi+ebx*2+0x42],dl
46890b:add    BYTE PTR [esi+ebx*2],dl
46890e:inc    edx
46890f:add    BYTE PTR [esi+ecx*2],bl
468912:inc    edx
468913:add    ah,ch
468915:dec    ebp
468916:inc    edx
468917:add    BYTE PTR [esi+eax*2+0x466c0042],bl
46891e:inc    edx
46891f:add    BYTE PTR [ebx+esi*4+0x41],dh
468923:add    BYTE PTR [ebx+esi*4+0x41],al
468927:add    BYTE PTR [eax],bl
468929:inc    ecx
46892a:inc    edx
46892b:add    BYTE PTR [eax+eax*2+0x42],al
46892f:add    BYTE PTR [esi+esi*8+0x44],dl
468933:add    BYTE PTR [esi+esi*8],ah
468936:inc    esp
468937:add    BYTE PTR [esi+ecx*2+0x42],bl
46893b:add    BYTE PTR [esi+ecx*2],ch
46893e:inc    edx
46893f:add    BYTE PTR [eax],dl
468941:pop    esp
468942:inc    ebp
468943:add    BYTE PTR [eax-0x6bffbaa5],ah
468949:arpl   WORD PTR [edx+0x0],eax
46894c:arpl   WORD PTR fs:[edx+0x0],eax
468950:cmp    al,0x6d
468952:inc    edx
468953:add    al,ch
468955:ins    BYTE PTR es:[edi],dx
468956:inc    edx
468957:add    BYTE PTR [ecx+edi*2],bh
46895a:inc    edx
46895b:add    BYTE PTR [ecx+edi*2],cl
46895e:inc    edx
46895f:add    BYTE PTR [ecx+edi*2],al
468962:inc    edx
468963:add    ah,dl
468965:js     0x4689a9
468967:add    ah,cl
468969:js     0x4689ad
46896b:add    BYTE PTR [eax+edi*2+0x78940042],bl
468972:inc    edx
468973:add    BYTE PTR [eax+edi*2+0x42],ah
468977:add    BYTE PTR [eax+0x78004279],ch
46897d:jns    0x4689c1
46897f:add    BYTE PTR [eax],dh
468981:rol    BYTE PTR [edx+0x0],1
468984:add    al,dl
468986:inc    edx
468987:add    BYTE PTR [esi+ebp*4],dh
46898a:inc    ebx
46898b:add    BYTE PTR [esi+ebp*4],al
46898e:inc    ebx
46898f:add    BYTE PTR [esi+ebx*2+0x5e5c0042],cl
468996:inc    edx
468997:add    al,dl
468999:pop    esi
46899a:inc    edx
46899b:add    BYTE PTR [esi+ebx*2+0x79f00042],dl
4689a2:inc    edx
4689a3:add    al,al
4689a5:jns    0x4689e9
4689a7:add    BYTE PTR [eax],ch
4689a9:jp     0x4689ed
4689ab:add    al,bh
4689ad:jns    0x4689f1
4689af:add    BYTE PTR [eax],al
4689b1:sahf
4689b2:inc    edx
4689b3:add    BYTE PTR [ebp+ebx*4-0x3a07ffbe],ah
4689ba:inc    edx
4689bb:add    BYTE PTR [eax+0x5c0042c5],dh
4689c1:js     0x468a05
4689c3:add    BYTE PTR [eax+edi*2],ch
4689c6:inc    edx
4689c7:add    BYTE PTR [eax+0x5800426d],cl
4689cd:ins    DWORD PTR es:[edi],dx
4689ce:inc    edx
4689cf:add    ah,cl
4689d1:into
4689d2:inc    edx
4689d3:add    BYTE PTR [esi+ecx*8-0x30cbffbe],al
4689da:inc    edx
4689db:add    ah,ch
4689dd:into
4689de:inc    edx
4689df:add    BYTE PTR [esi+ecx*8],cl
4689e2:inc    edx
4689e3:add    ah,dl
4689e5:int    0x42
4689e7:add    BYTE PTR [esi+ecx*8+0x42],ah
4689eb:add    BYTE PTR [esi+ecx*8],dh
4689ee:inc    edx
4689ef:add    BYTE PTR [ecx*8-0x32fbffbe],dh
4689f6:inc    edx
4689f7:add    BYTE PTR [esp+ecx*8-0x338fffbe],ch
4689fe:inc    edx
4689ff:add    BYTE PTR [edi+ebp*4-0x5093ffbd],bl
468a06:inc    ebx
468a07:add    BYTE PTR [eax+0x500042cf],ah
468a0d:iret
468a0e:inc    edx
468a0f:add    al,bh
468a11:iret
468a12:inc    edx
468a13:add    BYTE PTR [eax+0x600042cf],ch
468a19:mov    BYTE PTR [edx+0x0],0x30
468a1d:mov    BYTE PTR [edx+0x0],0x44
468a21:push   ebx
468a22:inc    ebx
468a23:add    ah,cl
468a25:push   edx
468a26:inc    ebx
468a27:add    ah,dl
468a29:pop    esi
468a2a:inc    ebx
468a2b:add    BYTE PTR [eax+0x4400435e],dl
468a31:retf
468a32:inc    esp
468a33:add    ah,bl
468a35:retf   0x44
468a38:cmp    al,0xde
468a3a:inc    esp
468a3b:add    BYTE PTR [esi+ebx*8],cl
468a3e:inc    esp
468a3f:add    BYTE PTR [eax-0x44],ch
468a42:inc    ebx
468a43:add    al,dh
468a45:mov    ebx,0x61e80043
468a4a:inc    edx
468a4b:add    BYTE PTR [eax+0x64004261],bh
468a51:and    DWORD PTR [esi+0x0],eax
468a54:or     BYTE PTR [ecx],ah
468a56:inc    esi
468a57:add    ah,cl
468a59:sub    eax,DWORD PTR [esi+0x0]
468a5c:pushf
468a5d:sub    eax,DWORD PTR [esi+0x0]
468a60:fs push ebp
468a62:inc    esi
468a63:add    BYTE PTR [edx*2+0x57840046],dh
468a6a:inc    esi
468a6b:add    BYTE PTR [edi+edx*2+0x46],dl
468a6f:add    BYTE PTR [eax-0x78],bl
468a72:inc    esi
468a73:add    BYTE PTR [eax+ecx*4],bl
468a76:inc    esi
468a77:add    BYTE PTR [eax],al
468a79:add    BYTE PTR [eax],al
468a7b:add    BYTE PTR [eax-0x78],ah
468a7e:inc    esi
468a7f:add    BYTE PTR [ebp-0x75],dl
468a82:in     al,dx
468a83:add    esp,0xfffffff0
468a86:mov    eax,0x468888
468a8b:call   0x406588
468a90:mov    eax,ds:0x46a184
468a95:mov    eax,DWORD PTR [eax]
468a97:call   0x460c08
468a9c:mov    eax,ds:0x46a184
468aa1:mov    eax,DWORD PTR [eax]
468aa3:mov    edx,0x468af8
468aa8:call   0x460818
468aad:mov    ecx,DWORD PTR ds:0x46a13c
468ab3:mov    eax,ds:0x46a184
468ab8:mov    eax,DWORD PTR [eax]
468aba:mov    edx,DWORD PTR ds:0x46578c
468ac0:call   0x460c20
468ac5:mov    ecx,DWORD PTR ds:0x46a008
468acb:mov    eax,ds:0x46a184
468ad0:mov    eax,DWORD PTR [eax]
468ad2:mov    edx,DWORD PTR ds:0x46556c
468ad8:call   0x460c20
468add:mov    eax,ds:0x46a184
468ae2:mov    eax,DWORD PTR [eax]
468ae4:call   0x460ca0
468ae9:call   0x404628
468aee:add    BYTE PTR [eax],al
468af0:(bad)
468af1:(bad)
468af2:(bad)
468af3:dec    DWORD PTR ds:0x50000000
468af9:popa
468afa:arpl   WORD PTR [ebp+0x61],ebp
468afd:outs   dx,BYTE PTR ds:[esi]
468afe:and    BYTE PTR [ebp+0x64],al
