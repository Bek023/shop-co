#include <IOKit/IOKitLib.h>
#include <stdio.h>
#include <string.h>
typedef struct {char a[6]; } V; 
typedef struct {uint32_t size,type; uint8_t attr;} KI;
typedef struct {uint32_t key; struct{uint8_t a,b,c,r;uint16_t rel;} vers; struct{uint16_t v,l;uint32_t c,g,m;} pl; KI info; uint8_t result,status,data8; uint32_t data32; uint8_t bytes[32];} D;
static io_connect_t c;
static int call(D*i,D*o){size_t n=sizeof(D); return IOConnectCallStructMethod(c,2,i,sizeof(D),o,&n);}
int main(void){
  io_service_t s=IOServiceGetMatchingService(0,IOServiceMatching("AppleSMC")); if(!s||IOServiceOpen(s,mach_task_self(),0,&c)) return 1;
  D i,o; memset(&i,0,sizeof i); i.key='#KEY'; i.data8=9; if(call(&i,&o)) return 2; KI k=o.info; i.info.size=k.size; i.data8=5; if(call(&i,&o)) return 2;
  uint32_t n=(o.bytes[0]<<24)|(o.bytes[1]<<16)|(o.bytes[2]<<8)|o.bytes[3];
  for(uint32_t x=0;x<n;x++){ memset(&i,0,sizeof i); i.data8=8; i.data32=x; if(call(&i,&o)) continue; uint32_t key=o.key;
    if((key>>24)!='T') continue; char b=(key>>16)&255; if(b!='p'&&b!='g'&&b!='e') continue;
    memset(&i,0,sizeof i); i.key=key; i.data8=9; if(call(&i,&o)||o.info.type!='flt ') continue; i.info.size=o.info.size; i.data8=5; if(call(&i,&o)) continue;
    float f; memcpy(&f,o.bytes,4); if(f>10&&f<130) printf("%.1f\t%c%c%c%c\n",f,key>>24,key>>16&255,key>>8&255,key&255); }
  return 0; }
