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
