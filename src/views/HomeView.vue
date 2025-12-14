<script setup lang="ts">
import { CallbackProperty, Cartesian3, Color, ColorMaterialProperty, defined, GeoJsonDataSource, ScreenSpaceEventHandler, ScreenSpaceEventType, Viewer } from 'cesium'
import { onMounted } from 'vue'

onMounted(() => {
    const viewer: Viewer = new Viewer('cesiumMap')
    viewer.camera.setView({
        destination: Cartesian3.fromDegrees(104.0, 35.0, 8000000)
    })

    const geoJsonUrl = '/geoJson/100000.geoJson'
    const defaultColor = Color.PINK.withAlpha(0.5)
    const highlightColor = Color.YELLOW.withAlpha(0.8)
    let highlightedEntity: any = null

    // 加载GeoJSON数据
    GeoJsonDataSource.load(geoJsonUrl, {
        stroke: Color.HOTPINK,
        fill: defaultColor,
        strokeWidth: 3
    }).then(dataSource => {
        viewer.dataSources.add(dataSource)

        // 为每个实体设置 CallbackProperty 实现动态颜色
        const entities = dataSource.entities.values
        for (const entity of entities) {
            if (entity.polygon) {
                entity.polygon.material = new ColorMaterialProperty(
                    new CallbackProperty(() => {
                        return entity === highlightedEntity ? highlightColor : defaultColor
                    }, false)
                )
            }
        }

        // 鼠标移动事件处理
        const handler = new ScreenSpaceEventHandler(viewer.scene.canvas)
        handler.setInputAction((movement: any) => {
            const pickedObject = viewer.scene.pick(movement.endPosition)
            const pickedEntity = defined(pickedObject) ? pickedObject.id : null

            if (pickedEntity === highlightedEntity)
                return
            highlightedEntity = pickedEntity?.polygon ? pickedEntity : null
        }, ScreenSpaceEventType.MOUSE_MOVE)
    }).catch(error => {
        console.log(error)
    })
})
</script>

<template>
    <div class="cesium">
        <div id="cesiumMap" class="cesium-container" />
    </div>
</template>

<style lang="scss" scoped>
.cesium {
    width: 100vw;
    height: 100vh;

    .cesium-container {
        width: 100%;
        height: 100%;
    }
}
</style>
