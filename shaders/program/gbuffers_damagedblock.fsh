/*
--------------------------------------------------------------------------------

  Photon Shader by SixthSurge

  program/gbuffers_damagedblock:
  Handle block breaking overlay

--------------------------------------------------------------------------------
*/

#include "/include/global.glsl"

layout(location = 0) out vec4 damage_overlay;

#if MC_VERSION >= 260300
/* RENDERTARGETS: 13 */
#elif defined USE_SEPARATE_ENTITY_DRAWS
/* RENDERTARGETS: 0 */
#else
/* RENDERTARGETS: 3 */
#endif

in vec2 uv;

// ------------
//   Uniforms
// ------------

uniform sampler2D gtexture;

uniform vec2 taa_offset;
uniform vec2 view_pixel_size;

const float lod_bias = log2(taau_render_scale);

#include "/include/utility/color.glsl"

void main() {
#if defined TAA && defined TAAU
    vec2 coord = gl_FragCoord.xy * view_pixel_size * rcp(taau_render_scale);
    if (clamp01(coord) != coord) {
        discard;
    }
#endif

    damage_overlay = texture(gtexture, uv, lod_bias);
    if (damage_overlay.a < 0.1) {
        discard;
    }

#if MC_VERSION >= 260300
    vec3 linear_overlay = srgb_eotf_inv(clamp01(2.0 * damage_overlay.rgb));
    float luma = dot(linear_overlay, luminance_weights_rec709);
    float alpha = clamp01((1.0 - luma) * damage_overlay.a);
    damage_overlay = vec4(vec3(0.0), alpha);
#elif defined USE_SEPARATE_ENTITY_DRAWS
    damage_overlay.rgb =
        0.5 * srgb_eotf_inv(2.0 * damage_overlay.rgb) * rec709_to_rec2020;
    damage_overlay.a = 1.0;
#else
    // Old overlay handling
    // alpha of 1 <=> block breaking overlay
    damage_overlay.a = 1.0 / 255.0;
#endif
}
