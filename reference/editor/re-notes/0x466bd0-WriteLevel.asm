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
