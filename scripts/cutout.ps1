Add-Type -AssemblyName System.Drawing
$code = @'
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class Cutout {
  public static void Run(string src, string dst){
    using(Bitmap orig = new Bitmap(src)){
      int w = 700; int h = (int)(orig.Height * (700.0/orig.Width));
      Bitmap bmp = new Bitmap(w, h, PixelFormat.Format32bppArgb);
      using(Graphics g = Graphics.FromImage(bmp)){
        g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.HighQualityBicubic;
        g.DrawImage(orig, 0, 0, w, h);
      }
      BitmapData data = bmp.LockBits(new Rectangle(0,0,w,h), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
      int stride = data.Stride;
      int bytes = Math.Abs(stride) * h;
      byte[] buf = new byte[bytes];
      Marshal.Copy(data.Scan0, buf, 0, bytes);
      bool[] bg = new bool[w*h];
      Queue<int> q = new Queue<int>();
      Func<int,int,bool> light = delegate(int x,int y){
        int o = y*stride + x*4;
        return buf[o+2] > 200 && buf[o+1] > 200 && buf[o] > 200;
      };
      Action<int,int> seed = delegate(int x,int y){
        int idx = y*w+x;
        if(!bg[idx] && light(x,y)){ bg[idx]=true; q.Enqueue(idx); }
      };
      for(int x=0;x<w;x++){ seed(x,0); seed(x,h-1); }
      for(int y=0;y<h;y++){ seed(0,y); seed(w-1,y); }
      int[] dx = {1,-1,0,0}; int[] dy = {0,0,1,-1};
      while(q.Count>0){
        int idx=q.Dequeue(); int x=idx%w, y=idx/w;
        for(int k=0;k<4;k++){ int nx=x+dx[k], ny=y+dy[k];
          if(nx<0||ny<0||nx>=w||ny>=h) continue; int ni=ny*w+nx;
          if(!bg[ni] && light(nx,ny)){ bg[ni]=true; q.Enqueue(ni); }
        }
      }
      for(int pass=0; pass<3; pass++){
        List<int> clear = new List<int>();
        for(int y=0;y<h;y++) for(int x=0;x<w;x++){
          int idx=y*w+x; if(bg[idx]) continue;
          int o=y*stride+x*4; int br=(buf[o]+buf[o+1]+buf[o+2])/3;
          if(br<185) continue;
          for(int k=0;k<4;k++){ int nx=x+dx[k], ny=y+dy[k]; if(nx<0||ny<0||nx>=w||ny>=h) continue; if(bg[ny*w+nx]){ clear.Add(idx); break; } }
        }
        foreach(int idx in clear) bg[idx]=true;
      }
      for(int y=0;y<h;y++) for(int x=0;x<w;x++){ if(bg[y*w+x]){ int o=y*stride+x*4; buf[o+3]=0; } }
      Marshal.Copy(buf, 0, data.Scan0, bytes);
      bmp.UnlockBits(data);
      bmp.Save(dst, ImageFormat.Png);
    }
  }
}
'@
Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing
[Cutout]::Run("D:\olyndira-dora\src\assets\profile.jpeg","D:\olyndira-dora\src\assets\profile-cutout.png")
Write-Output ("cutout size=" + (Get-Item "D:\olyndira-dora\src\assets\profile-cutout.png").Length)
