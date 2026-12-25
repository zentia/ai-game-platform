package io.dsh.workbuddy;

import org.godotengine.godot.GodotActivity;

import java.util.ArrayList;
import java.util.List;

/** 单 APK 内的 Godot 原生运行时入口。
 *  GodotHost.getCommandLine() 会被 Godot.kt 追加到 _cl_ 之后，
 *  这里按当前热更的 pck 指定 --main-pack，实现按游戏切换内容。 */
public class GodotGameActivity extends GodotActivity {
    @Override
    public List<String> getCommandLine() {
        List<String> args = new ArrayList<String>();
        args.add("--main-pack");
        args.add(new java.io.File(getFilesDir(), "native.pck").getAbsolutePath());
        return args;
    }
}
